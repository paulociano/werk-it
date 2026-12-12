import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {rules as r} from '../src/core/campaign.mjs';
import {validState,encode,decode,inspect} from '../src/core/campaign-save.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {stories,lifeReward,lifeRequest,lifeGoal} from '../src/core/life.mjs';
import {availableArt,expressionPath} from '../src/ui/e01-story.mjs';
import {dropAction} from '../src/ui/drag.mjs';
import {legacyBoard} from './legacy-board.mjs';

function player(){
 let s=r.initial();
 function act(action){
  const result=r.transition(s,action);
  assert.ok(result.ok,result.message);
  s=result.state;
  assert.ok(validState(s),JSON.stringify(action));
 }
 function make(family,level){
  if(level===1){
   if(!s.energy&&!s.free)act({type:'rest'});
   act({type:'spawn',family});
   return s.board.findIndex(v=>v?.id===s.nextId-1);
  }
  const from=make(family,level-1),to=make(family,level-1);
  act({type:'move',from,to});
  return to;
 }
 function reload(){
  const before=s;
  s=decode(JSON.parse(JSON.stringify(encode(s))));
  assert.deepEqual(s,before);
 }
 return {get state(){return s;},act,make,reload};
}
test('old full 7x9 save retains every coordinate and bag item after expansion',()=>{
 const game=player();
 game.act({type:'store',from:game.make('cleaning',1)});
 const old=legacyBoard(game.state);
 old.board=old.board.map(cell=>cell??{kind:'item',id:old.nextId++,family:'cleaning',level:1});
 const envelope={saveVersion:7,catalogVersion:'campaign-0.12',contentVersion:'campaign-0.13',state:old};
 const state=decode(envelope);
 assert.equal(state.board.length,88);
 assert.deepEqual(legacyBoard(state),old);
 assert.equal(state.board[39].family,'pet');
 assert.equal(state.board[7].kind,'locked');
 assert.equal(encode(state).saveVersion,8);
 assert.deepEqual(inspect({current:{},backup:envelope}).state,state);
 assert.equal(decode({...envelope,state:{...old,board:old.board.slice(0,62)}}),null);
 assert.equal(decode({...envelope,state:{...old,life:{pet:3}}}),null);
});
test('all generators use distinct board cells, all story art exists',()=>{
 const cells=Object.values(r.generators).map(g=>g.cell);
 assert.equal(cells.length,12);
 assert.equal(new Set(cells).size,cells.length);
 assert.ok(cells.every(i=>Number.isInteger(i)&&i>=0&&i<88));
 for(const [family,s] of Object.entries(stories)){
  for(const d of [r.generators[family],...r.catalog[family]])
   assert.ok(existsSync(new URL('../public/assets/'+d.sprite,import.meta.url)),d.sprite);
  for(const [name,mood] of s.chapters.flat())assert.ok(availableArt.has(expressionPath(name,mood)));
 }
});
test('parallel chapter claims clean only the finished family and keep rewards across reloads',()=>{
 const game=player(),families=Object.keys(stories);
 assert.equal(lifeRequest(game.state,'banho'),null);
 assert.ok(!r.transition(game.state,{type:'spawn',family:'banho'}).ok);
 while(!game.state.unlockedScenes.includes('s01e03.final'))game.act(nextHint(game.state,r).action);
 const {completed,unlockedScenes,coins,stars}=game.state;
 for(let step=0;step<3;step++){
  for(const family of families){
   const from=game.make(family,step+2);
   game.act({type:'store',from,slot:0});
   if(step===2){
    game.act({type:'store',from:game.make(family,1),slot:1});
    game.make(family,1);
   }
   const before=game.state;
   const action={type:'life',family,step};
   assert.equal(r.transition(before,{...action,step:step+1}).ok,false);
   game.act(action);
   assert.equal(before.inventory[0].family,family);
   assert.equal(game.state.inventory[0],null);
   assert.equal(r.transition(game.state,action).ok,false);
   game.reload();
   if(step===2){
    const cell=stories[family].cell;
    assert.equal(game.state.board[cell],null);
    assert.ok(![...game.state.board,...game.state.inventory].some(v=>v?.family===family));
    assert.ok(!r.transition(game.state,{type:'spawn',family}).ok);
    assert.ok(r.catalog[family].every(d=>game.state.discovered.includes(d.id)));
    game.act({type:'move',from:game.make('coffee',1),to:cell});
    game.reload();
   }
  }
 }
 for(const family of families)assert.equal(game.state.board[stories[family].cell].family,'coffee');
 assert.deepEqual(game.state.completed,completed);
 assert.deepEqual(game.state.unlockedScenes,unlockedScenes);
 assert.equal(game.state.stars,stars);
 assert.equal(game.state.coins,coins+families.length*lifeReward);
 assert.ok(!validState({...game.state,coins:game.state.coins+lifeReward}));
 assert.ok(!validState({...game.state,life:{pet:4}}));
 assert.ok(!validState({...game.state,life:{...game.state.life,fake:1}}));
 while(!game.state.unlockedScenes.includes('s01e10.final'))game.act(nextHint(game.state,r).action);
 assert.equal(game.state.coins,682+4*lifeReward);
 game.reload();
});
test('level four is terminal, bottom right supports movement, drag, inventory and retrieval',()=>{
 const game=player();
 const from=game.make('pet',4),to=game.make('pet',4);
 const s=game.state;
 assert.ok(!r.transition(s,{type:'move',from,to}).ok);
 const drag=i=>dropAction(s,{zone:'board',i:from,id:s.board[from].id,revision:s.revision},{zone:'board',i});
 assert.equal(drag(to),null);
 game.act(drag(87));
 game.act({type:'store',from:87});
 game.act({type:'retrieve',slot:0,to:87});
 assert.equal(game.state.board[87].level,4);
 assert.ok(!r.transition(game.state,{type:'move',from:87,to:88}).ok);
 game.reload();
});

test('life panel locates the board cell, delivers chapters and keeps the adopted cat at home',async t=>{
 const {installLife}=await import('../src/ui/life-view.mjs');
 const old=[globalThis.document,globalThis.Image];
 t.after(()=>{[globalThis.document,globalThis.Image]=old;});
 let focus;
 class Element{
  children=[];classList={toggle(){}};
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=children;}
  addEventListener(){} setAttribute(){} showModal(){} close(){} scrollIntoView(){}
  focus(){focus=this;}
  querySelectorAll(selector){return this.children.filter(c=>'.'+c.className===selector);}
 }
 const ids={},by=id=>ids[id]??=new Element();
 globalThis.document={createElement:()=>new Element(),getElementById:by};
 globalThis.Image=Element;
 const game=player();
 let tracking=null;
 const update=installLife({rules:r,getState:()=>game.state,getTracking:()=>tracking,
  trackLife:family=>{tracking=family;update(false);},
  commit:action=>{game.act(action);if(!lifeRequest(game.state,tracking))tracking=null;update(false);return true;},
  visual:()=>new Element(),asset:'',profile:()=>({look:'party'})});
 by('board').children=Array.from({length:88},()=>new Element());
 update(false);
 assert.ok(by('homePet').hidden);
 by('openLife').onclick();
 const panel=by('lifePanel');
 assert.equal(by('lifeTabs').children.length,4);
 await panel.children.at(-1).onclick();
 assert.equal(focus,by('board').children[39]);
 assert.equal(tracking,'pet');
 assert.equal(by('untrackLife').hidden,false);
 assert.match(by('openLife').children[1].children[1].textContent,/2 toques · grátis/);
 for(const level of [2,3,4]){
  game.make('pet',level);
  update(false);
  assert.match(by('openLife').children[1].children[1].textContent,/Pronto para entregar/);
  by('openLife').onclick();
  await panel.children.at(-1).onclick();
  assert.equal(panel.querySelectorAll('.life-chapter').length,level-1);
 }
 assert.equal(by('homePet').hidden,false);
 assert.equal(by('untrackLife').hidden,true);
 assert.match(panel.children.at(-1).textContent,/concluída/);
});

test('keyboard navigation follows eight columns and stops at the board edges',async t=>{
 const {createBoardView}=await import('../src/ui/board-view.mjs');
 const old=globalThis.document;
 t.after(()=>{globalThis.document=old;});
 let focus;
 globalThis.document={createElement:()=>({dataset:{},focus(){focus=this;}})};
 const zone={id:'board',append(...children){this.children=children;},addEventListener(name,fn){this[name]=fn;}};
 createBoardView(zone,r.boardSize,r,()=>{},()=>{});
 for(const [i,key,expected] of [[0,'ArrowDown',8],[7,'ArrowRight',7],[8,'ArrowLeft',8],[87,'ArrowUp',79],[85,'End',87],[87,'Home',80]]){
  zone.keydown({target:zone.children[i],key,preventDefault(){}});
  assert.equal(focus,zone.children[expected]);
 }
});

test('tracking uses bag pairs, counts free taps and never splits higher levels',()=>{
 const game=player();
 const goal=()=>lifeGoal(game.state,'pet');
 const hint=()=>nextHint(game.state,r,{tracking:'pet'});
 assert.equal(goal().remaining,2);
 assert.equal(goal().energy,0);
 game.act(hint().action);
 assert.equal(goal().remaining,1);
 game.act(hint().action);
 assert.equal(goal().ready,false);
 assert.equal(goal().remaining,0);
 assert.equal(hint().kind,'merge');
 game.act(hint().action);
 assert.equal(goal().ready,true);
 game.act(hint().action);
 assert.equal(goal().energy,4);
 game.make('pet',4);
 assert.equal(goal().remaining,4);
 game.act({type:'store',from:game.make('pet',2)});
 game.make('pet',2);
 assert.equal(goal().remaining,0);
 assert.equal(hint().kind,'retrieve');
 game.act(hint().action);
 assert.equal(hint().kind,'merge');
 game.act(hint().action);
 assert.equal(hint().kind,'life');
 assert.equal(hint().targets[0].id,'openLife');
});

test('each story can be completed with hints while a campaign scene waits',()=>{
 const game=player();
 while(!game.state.unlockedScenes.includes('s01e03.final'))game.act(nextHint(game.state,r).action);
 while(!r.pendingScene(game.state))game.act(nextHint(game.state,r).action);
 const scene=r.pendingScene(game.state);
 for(const tracking of Object.keys(stories)){
  for(let i=0;i<50&&lifeRequest(game.state,tracking);i++){
   const hint=nextHint(game.state,r,{tracking});
   assert.ok(hint.action);
   if(hint.kind==='spawn')assert.equal(hint.action.family,tracking);
   game.act(hint.action);
  }
  assert.equal(lifeGoal(game.state,tracking),null);
  assert.equal(nextHint(game.state,r,{tracking}).action.id,scene.id);
 }
 assert.equal(r.pendingScene(game.state),scene);
});

test('full board guidance preserves a deliverable item from another story',()=>{
 const game=player();
 game.make('pet',2);
 game.make('pet',2);
 const s=game.state;
 const board=s.board.map((cell,i)=>cell??{kind:'item',id:i+100,family:'coffee',level:6});
 assert.equal(nextHint({...s,board},r).kind,'store');
});
