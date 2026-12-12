import test from 'node:test';
import assert from 'node:assert/strict';
import {recoverEnergy,energyCountdown} from '../src/core/energy.mjs';
import {rules} from '../src/core/campaign.mjs';
import {decode,encode,validState,nextRecord,inspect} from '../src/core/campaign-save.mjs';

const start = 1_800_000_000_000;
const depleted = {...rules.initial(),energy:0,free:0};
function play(state,action,now) {
 const result = rules.transition(recoverEnergy(state,now),action);
 assert.ok(result.ok,result.message);
 return recoverEnergy(result.state,now);
}

test('legacy saves start at first load, gain one per two minutes and retain partial time',()=>{
 const initial = recoverEnergy(decode(encode(depleted)),start);
 assert.equal(initial.energy,0);
 assert.equal(energyCountdown(initial,start),'+1 em 2:00');
 assert.equal(energyCountdown(initial,start+119999),'+1 em 0:01');
 assert.equal(recoverEnergy(initial,start+119999),initial);
 assert.equal(recoverEnergy(initial,start+120000).energy,1);
 const record = nextRecord(null,initial);
 const now = start+605000;
 const resumed = recoverEnergy(inspect(record).state,now);
 assert.equal(resumed.energy,5);
 assert.equal(energyCountdown(resumed,now),'+1 em 1:55');
 assert.deepEqual(recoverEnergy(decode(encode(resumed)),now),resumed);
 assert.equal(resumed.revision,initial.revision);
});

test('full energy banks no time and first two free spawns leave the clock off',()=>{
 const spawn = {type:'spawn',family:'coffee'};
 const now = start + 86400000;
 let state = recoverEnergy(recoverEnergy(depleted,start),now);
 assert.equal(state.energy,100);
 assert.equal(energyCountdown(state,now),'');
 state = {...state,free:2};
 for (let i=0;i<2;i++) {
  state = play(state,spawn,now+i);
  assert.equal(state.energySince,undefined);
 }
 state = play(state,spawn,now+2);
 assert.equal(state.energy,99);
 assert.equal(state.energySince,now+2);
 state = play(state,spawn,now+60000);
 assert.equal(state.energySince,now+2);
 assert.equal(recoverEnergy(state,now+120002).energy,99);
});

test('manual rest preserves progress and a clock rollback gives no bonus',()=>{
 const initial = recoverEnergy(depleted,start);
 const rested = play(initial,{type:'rest'},start+90000);
 assert.equal(rested.energy,20);
 assert.equal(recoverEnergy(rested,start+120000).energy,21);
 const reset = recoverEnergy(rested,start-10000);
 assert.equal(reset.energy,20);
 assert.equal(reset.energySince,start-10000);
 for (const energySince of [null,-1,0.5,'123',Infinity]) {
  assert.equal(validState({...depleted,energySince}),false);
 }
 assert.equal(validState({...rules.initial(),energySince:start}),false);
});
