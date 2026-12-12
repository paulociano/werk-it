import test from 'node:test';
import assert from 'node:assert/strict';
import {rules} from '../src/core/campaign.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {selectionHint} from '../src/ui/selection-hint.mjs';
import {pulse} from '../src/ui/game-fx.mjs';

test('tutorial distinguishes both free taps, selected pair, bag and delivery',()=>{
 let state=rules.initial();
 const hint=()=>nextHint(state,rules);
 function apply(action) {
  const result=rules.transition(state,action);
  assert.ok(result.ok,result.message);
  state=result.state;
 }
 assert.match(hint().message,/2 usos grátis/);
 apply(hint().action);
 assert.match(hint().message,/Último uso grátis/);
 apply(hint().action);
 const {from,to}=hint().action;
 const selected={zone:'board',i:from};
 assert.deepEqual(selectionHint(state,selected,rules).targets,[{zone:'board',index:to}]);
 apply({type:'store',from:to,slot:0});
 assert.match(selectionHint(state,selected,rules).message,/Guardar/);
 const bag={zone:'inventory',i:0};
 const target=selectionHint(state,bag,rules).targets[0];
 assert.equal(state.board[target.index],null);
 apply({type:'retrieve',slot:0,to:target.index});
 apply(hint().action);
 assert.equal(hint().kind,'deliver');
 assert.equal(selectionHint(state,null,rules),null);
});

test('reduced motion skips pulses and repeated feedback replays only its own animation',t=>{
 const previous=globalThis.matchMedia;
 t.after(()=>{ if(previous)globalThis.matchMedia=previous;else delete globalThis.matchMedia; });
 const classes=new Set();
 let plays=0;
 const reward={animationName:'reward',currentTime:120,play(){plays++;}};
 const element={classList:{contains:key=>classes.has(key),add:key=>classes.add(key)},
  getAnimations:()=>[{animationName:'other'},reward],
  get offsetWidth(){throw Error('forced layout');}};
 globalThis.matchMedia=()=>({matches:true});
 pulse(element,'fx-reward');
 assert.equal(classes.size,0);
 globalThis.matchMedia=()=>({matches:false});
 pulse(element,'fx-reward');
 pulse(element,'fx-reward');
 assert.equal(plays,1);
 assert.equal(reward.currentTime,0);
});

test('generators are commands, only items expose a selection state',async t=>{
 const {createBoardView}=await import('../src/ui/board-view.mjs');
 const previous=globalThis.document;
 t.after(()=>{ if(previous)globalThis.document=previous;else delete globalThis.document; });
 const cells=[];
 globalThis.document={createElement(){
  const attrs=new Map();
  return {dataset:{},setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k),
   getAttribute:k=>attrs.get(k),replaceChildren(){}};
 }};
 const state=rules.initial();
 const view=createBoardView({id:'board',append:(...items)=>cells.push(...items),addEventListener(){}},
  63,rules,()=>({}),()=>{});
 view.render(state.board,null,false);
 const gen=state.board.findIndex(value=>value?.kind==='generator');
 assert.match(cells[gen].getAttribute('aria-label'),/gerar/);
 assert.equal(cells[gen].getAttribute('aria-pressed'),undefined);
 const spawned=rules.transition(state,nextHint(state,rules).action).state;
 const slot=spawned.board.findIndex(value=>value?.kind==='item');
 view.render(spawned.board,null,false);
 assert.equal(cells[slot].getAttribute('aria-pressed'),'false');
 view.render(state.board,null,false);
 assert.equal(cells[slot].getAttribute('aria-pressed'),undefined);
});
