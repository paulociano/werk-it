import {legacyBoard} from './legacy-board.mjs';
import assert from 'node:assert/strict';
import {rules as r} from '../src/core/campaign.mjs';
import {backdrops, backdropSpending, canUseBackdrop} from '../src/core/backdrops.mjs';
import {decode, encode, inspect, nextRecord, validState} from '../src/core/campaign-save.mjs';
import {nextHint} from '../src/core/hints.mjs';

function step(state, action) {
 const result = r.transition(state,action);
 assert.equal(result.ok,true,result.message);
 assert(validState(result.state));
 return result.state;
}

const backdrop = 'neon-pista';
const buy = {type:'buyBackdrop',id:backdrop};
let state = r.initial();

assert.equal(r.transition(state,buy).ok,false);
assert.equal(r.transition(state,{type:'buyBackdrop',id:'coral'}).ok,false);
assert.equal(r.transition(state,{type:'buyBackdrop',id:'__proto__'}).ok,false);
assert.equal(canUseBackdrop('coral'),true);
assert.equal(canUseBackdrop(backdrop),false);

while (state.coins < backdrops[backdrop].price) state = step(state,nextHint(state,r).action);
const before = state;
const legacy = {saveVersion:6,catalogVersion:'campaign-0.12',contentVersion:'campaign-0.12',state:legacyBoard(before)};
assert.deepEqual(decode(legacy),before);

state = step(before,buy);
assert.equal(state.coins,before.coins - backdrops[backdrop].price);
assert.deepEqual(state.ownedBackdrops,[backdrop]);
assert.equal(canUseBackdrop(backdrop,state.ownedBackdrops),true);
assert.equal(backdropSpending(state.ownedBackdrops),backdrops[backdrop].price);

const {coins,revision,ownedBackdrops,...unchanged} = state;
const {coins:oldCoins,revision:oldRevision,...previousProgress} = before;
assert.deepEqual(unchanged,previousProgress);
assert.equal(revision,oldRevision+1);
const duplicate = r.transition(state,buy);
assert.equal(duplicate.ok,false);
assert.equal(duplicate.state,state);
assert.deepEqual(decode(encode(state)),state);
assert.equal(decode({...legacy,state}),null);

for (const unsafe of [
 {...state,ownedBackdrops:[backdrop,backdrop]},
 {...state,ownedBackdrops:['coral']},
 {...state,coins:oldCoins},
 {...state,ownedBackdrops:['__proto__']},
 {...state,ownedBackdrops:null}
]) {
 assert.equal(validState(unsafe),false);
}

const written = nextRecord({current:legacy,backup:null},state);
assert.deepEqual(written.backup,legacy);
assert.deepEqual(inspect(written),{status:'ok',state});
assert.deepEqual(inspect({...written,current:null}),{status:'recover',state:before});

while (nextHint(state,r).kind !== 'complete') state = step(state,nextHint(state,r).action);
assert.equal(state.completed.length,27);
assert.equal(state.coins,682-backdrops[backdrop].price);
console.log('PASS compras, validação, save v6, backup e campanha completa com gasto de moedas');
