import test from 'node:test';
import assert from 'node:assert/strict';
import {journeyProgress} from '../src/core/journey.mjs';
import {rules} from '../src/core/campaign.mjs';
import {episodes} from '../src/core/season-one.mjs';
import {activities} from '../src/core/activities.mjs';
import {gate as bateuGate} from '../src/core/bateu.mjs';
const config={episodes,orders:rules.orders,scenes:rules.scenes,activities,bateuGate};
const view=state=>journeyProgress(state,config);
test('new campaign has ten chapters, 27 orders and only first chapter current',()=>{
 const state=rules.initial(), before=JSON.stringify(state), p=view(state);
 assert.equal(p.total,10); assert.equal(p.orders,27); assert.equal(p.completed,0);
 assert.equal(p.chapters[0].status,'current');
 assert.ok(p.chapters.slice(1).every(c=>c.status==='locked'));
 assert.equal(p.chapters.reduce((sum,c)=>sum+c.total,0),27);
 assert.ok(p.extras.every(a=>a.status==='locked'));
 assert.equal(JSON.stringify(state),before);
});
test('last order does not complete episode before its closing scene',()=>{
 const state={...rules.initial(),completed:rules.orders.slice(0,5).map(o=>o.id),
 unlockedScenes:rules.scenes.slice(0,2).map(s=>s.id)};
 const p=view(state);
 assert.equal(p.chapters[0].delivered,5); assert.equal(p.chapters[0].status,'current');
 assert.equal(p.renovations[0].done,true);
 assert.equal(view({...state,unlockedScenes:[...state.unlockedScenes,episodes[0].until]}).chapters[1].status,'current');
});
test('every episode transition is derived from the canonical finale',()=>{
 for(let i=0;i<episodes.length;i++){
  const final=rules.scenes.findIndex(s=>s.id===episodes[i].until);
  const order=rules.orders.findIndex(o=>o.id===rules.scenes[final].after);
  const p=view({...rules.initial(),completed:rules.orders.slice(0,order+1).map(o=>o.id),
   unlockedScenes:rules.scenes.slice(0,final+1).map(s=>s.id)});
  assert.equal(p.completed,i+1);
  assert.equal(p.chapters[i].status,'complete');
  if(i+1<episodes.length) assert.equal(p.chapters[i+1].status,'current');
  else assert.equal(p.finished,true);
 }
});
test('optional activities are independent of final completion and claimed results',()=>{
 const state={...rules.initial(),completed:rules.orders.map(o=>o.id),unlockedScenes:rules.scenes.map(s=>s.id)};
 const p=view(state);
 assert.equal(p.finished,true); assert.equal(p.delivered,27);
 assert.ok(p.renovations.every(r=>r.done));
 assert.ok(p.extras.every(a=>a.status==='available'));
 const claimed=view({...state,bateu:{route:'friendship'},activities:{date:'solo'}});
 assert.equal(claimed.extras.find(a=>a.id==='bateu').status,'complete');
 assert.equal(claimed.extras.find(a=>a.id==='date').status,'complete');
 assert.equal(claimed.extras.find(a=>a.id==='bar').status,'available');
 assert.equal(claimed.finished,true);
});
