import test from 'node:test';
import assert from 'node:assert/strict';
import {rules as r} from '../src/core/campaign.mjs';
import {decode,encode} from '../src/core/campaign-save.mjs';
import {festival} from '../src/core/festival.mjs';
import {encore} from '../src/core/encore.mjs';
import {renderQueue} from '../src/ui/order-queue.mjs';

function play(){
 let state=r.initial();
 function act(action){
  const result=r.transition(state,action);
  assert.ok(result.ok,result.message);
  state=result.state;
 }
 function make(family,level){
  if(level===1){
   if(!state.free&&!state.energy)act({type:'rest'});
   act({type:'spawn',family});
   return state.board.findIndex(v=>v?.id===state.nextId-1);
  }
  const from=make(family,level-1),to=make(family,level-1);
  act({type:'move',from,to});
  return to;
 }
 function supply(entries){
  for(const {order} of entries)for(const q of order.requirements)make(q.family,q.level);
 }
 function batch(){
  const entries=r.queue(state);
  assert.ok(entries.length);
  supply(entries);
  const ids=entries.map(e=>e.order.id);
  const revision=state.revision,coins=state.coins;
  act({type:'deliver',id:ids[0],ids});
  assert.equal(state.revision,revision+1);
  assert.equal(state.coins,coins+entries.reduce((sum,e)=>sum+e.order.coins,0));
  assert.deepEqual(decode(encode(state)),state);
 }
 function finish(){
  while(!state.unlockedScenes.includes('s01e10.final')){
   const scene=r.pendingScene(state);
   if(scene){
    assert.deepEqual(r.queue(state),[]);
    act({type:'scene',id:scene.id});
   }else batch();
  }
  assert.equal(state.coins,682);
  assert.equal(state.stars,0);
  assert.equal(state.unlockedScenes.length,22);
 }
 return {get state(){return state;},act,make,supply,batch,finish};
}

test('a batch consumes distinct board and bag items once, or nothing on failure',()=>{
 const game=play();
 game.act({type:'store',from:game.make('cleaning',2)});
 game.make('coffee',2);
 game.make('cleaning',3);
 game.make('coffee',3);
 const before=game.state;
 const snapshot=structuredClone(before);
 const ids=r.queue(before).map(e=>e.order.id);
 assert.equal(ids.length,5);
 assert.equal(r.queue(before)[4].slots,null);
 for(const list of [ids,[],['o01','o01'],['o01','o03'],['o01','o02','o03','o04','o05','o06']]){
  const result=r.transition(before,{type:'deliver',id:'o01',ids:list});
  assert.equal(result.ok,false);
  assert.equal(result.state,before);
  assert.deepEqual(before,snapshot);
 }
 const action={type:'deliver',id:'o01',ids:ids.slice(0,4)};
 game.act(action);
 assert.equal(game.state.inventory[0],null);
 assert.equal(game.state.coins,50);
 assert.equal(game.state.xp-before.xp,26);
 assert.equal(game.state.stars,4);
 assert.equal(r.transition(game.state,action).ok,false);
 assert.equal(r.pendingScene(game.state).id,'s01e01.s03');
 game.act({type:'scene',id:'s01e01.s03'});
 assert.equal(r.pendingScene(game.state).id,'s01e01.reforma');
 assert.deepEqual(decode(encode(game.state)),game.state);
});

for(const partner of ['jade','venus'])test('campaign, festival '+partner+' and encore keep separate rewards and gates',()=>{
 const game=play();
 game.finish();
 game.act({type:'festival',active:true,partner});
 assert.equal(r.queue(game.state)[1].order.requirements[0].family,partner==='jade'?'fashion':'wigs');
 game.batch();
 assert.equal(game.state.festival.count,festival.length);
 assert.equal(game.state.festival.active,false);
 assert.equal(game.state.encoreCount,undefined);
 game.batch();
 assert.equal(game.state.encoreCount,encore.length);
 assert.deepEqual(r.queue(game.state),[]);
});

test('the second button submits only the displayed consecutive ready orders',t=>{
 const game=play();
 const original=globalThis.document;
 t.after(()=>{globalThis.document=original;});
 globalThis.document={createElement:()=>({append(){}})};
 const controls={ol:{replaceChildren(){}},summary:{},button:{}};
 const root={querySelector:key=>controls[key]};
 const render=()=>renderQueue(root,game.state,r,[],false,game.act);
 game.supply(r.queue(game.state).slice(0,1));
 render();
 assert.ok(controls.button.hidden);
 game.make('coffee',2);
 game.make('coffee',3);
 render();
 assert.match(controls.button.textContent,/Entregar 2 juntos · \+20 moedas/);
 controls.button.onclick();
 assert.deepEqual(game.state.completed,['o01','o02']);
 render();
 assert.ok(root.hidden);
});

test('festival shows the intervening scripts for a combined delivery',async t=>{
 const {renderFestival}=await import('../src/ui/festival-view.mjs');
 const original=[globalThis.document,globalThis.Image];
 t.after(()=>{[globalThis.document,globalThis.Image]=original;});
 const el=()=>({append(){},prepend(){}});
 globalThis.document={createElement:el};
 globalThis.Image=class {};
 const rows=[];
 const root={replaceChildren(){},append(node){rows.push(node);}};
 renderFestival(root,{count:3,active:true,partner:'jade'},()=>{},3);
 const text=rows.map(row=>row.textContent).join(' ');
 const lines=[festival[0].outro,festival[1].intro,festival[1].outro,festival[2].intro,festival[2].outro,festival[3].intro];
 let offset=0;
 for(const line of lines){
  const at=text.indexOf(line,offset);
  assert.ok(at>=offset,line);
  offset=at+line.length;
 }
});
