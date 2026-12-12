import {legacyBoard} from './legacy-board.mjs';
import assert from 'node:assert/strict';
import {activities, dateReplies, roundsById, searchGoals, searchProps} from '../src/core/activities.mjs';
import {rules} from '../src/core/campaign.mjs';
import {validState, decode, encode} from '../src/core/campaign-save.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {seasonGenerators} from '../src/core/season-one.mjs';

let state = rules.initial();
for (const activity of activities) {
 assert.equal(rules.transition(state,{type:'activity',id:activity.id,result:activity.results[0]}).ok,false);
}
for (const family of Object.keys(seasonGenerators)) {
 assert.equal(rules.transition(state,{type:'spawn',family}).ok,false);
}

assert.equal(new Set(searchGoals.map(goal=>goal.index)).size,searchGoals.length);
assert(searchGoals.every(goal=>searchProps[goal.index]));
assert.deepEqual(dateReplies.map(reply=>reply.result),activities.find(activity=>activity.id==='date').results);
assert(Object.values(roundsById).flat().every(round=>round.choices[round.answer]));

const reached = new Set();
while (true) {
 const hint = nextHint(state,rules);
 if (hint.kind === 'complete') break;
 assert(hint.action,hint.message);
 const before = state;
 const step = rules.transition(before,hint.action);
 assert(step.ok,step.message);
 state = step.state;
 for (const activity of activities.filter(entry=>entry.gate===hint.action.id&&hint.action.type==='scene')) {
  for (const result of activity.results) {
   const claim = {type:'activity',id:activity.id,result};
   const completed = rules.transition(state,claim);
   assert(completed.ok);
   assert(validState(completed.state));
   assert.deepEqual(completed.state.activities,{...state.activities,[activity.id]:result});
   assert.equal(completed.state.stars,state.stars);
   assert.equal(completed.state.coins,state.coins);
   assert.equal(completed.state.energy,state.energy);
   assert.equal(rules.transition(completed.state,claim).ok,false);
   assert.deepEqual(decode(encode(completed.state)),completed.state);
   assert(!validState({...completed.state,activities:{[activity.id]:'unknown'}}));
  }
  state = rules.transition(state,{type:'activity',id:activity.id,result:activity.results[0]}).state;
  reached.add(activity.id);
 }
 for (const [family,generator] of Object.entries(seasonGenerators)) {
  if (hint.action.type !== 'scene' || generator.after !== hint.action.id) continue;
  assert(rules.generatorAvailable(state,family));
  assert.equal(before.board[generator.cell].kind,'locked');
  assert.deepEqual(state.board[generator.cell],{kind:'generator',family});
  assert.deepEqual(state.board.filter(v=>v?.kind==='item'),before.board.filter(v=>v?.kind==='item'));
 }
}
assert.equal(reached.size,activities.length);
assert.equal(state.completed.length,27);
assert(!decode({saveVersion:4,catalogVersion:'campaign-0.8',contentVersion:'campaign-0.10',state:legacyBoard(state)}));
console.log('PASS optional activity gates/results, replay, save and generator slots');
