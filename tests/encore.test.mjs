import test from 'node:test';
import assert from 'node:assert/strict';
import {rules as r} from '../src/core/campaign.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {encode,decode,validState} from '../src/core/campaign-save.mjs';
import {encore} from '../src/core/encore.mjs';

test('Bis do Último Salto starts after the finale and pays once per request', () => {
 let state = r.initial();
 function step(action) {
  const result = r.transition(state,action);
  assert.ok(result.ok,result.message);
  state = result.state;
  assert.ok(validState(state));
 }
 const tip = () => nextHint(state,r,{includeEncore:true});
 const first = {type:'deliver',id:encore[0].id};
 for (let i=0;i<300 && !state.unlockedScenes.includes('s01e10.final');i++) {
  assert.equal(r.transition(state,first).ok,false);
  step(tip().action);
 }
 const finale = decode(encode(state));
 assert.equal(finale.coins,682);
 assert.equal(nextHint(state,r).kind,'complete');
 assert.equal(validState({...state,encoreCount:1}),false);
 for (const order of encore) {
  assert.equal(r.currentRequest(state).id,order.id);
  assert.equal(r.transition(state,{type:'deliver',id:order.id}).ok,false);
  for (let i=0;i<20 && tip().kind!=='deliver';i++) step(tip().action);
  const action = tip().action;
  assert.deepEqual(action,{type:'deliver',id:order.id});
  const from = r.matches(state,order)[0].i;
  step({type:'store',from,slot:0});
  step(action);
  assert.equal(state.inventory[0],null);
  assert.equal(r.transition(state,action).ok,false);
  assert.deepEqual(decode(encode(state)),state);
  state = decode(encode(state));
  assert.deepEqual(state.completed,finale.completed);
  assert.deepEqual(state.unlockedScenes,finale.unlockedScenes);
  assert.equal(state.stars,0);
 }
 assert.equal(state.coins,742);
 assert.equal(tip().kind,'complete');
 assert.equal(validState({...state,encoreCount:5,coins:757}),false);
});
