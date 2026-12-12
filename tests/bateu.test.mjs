import {legacyBoard} from './legacy-board.mjs';
import assert from 'node:assert/strict';
import {rules as r} from '../src/core/campaign.mjs';
import {encode,decode,validState} from '../src/core/campaign-save.mjs';
import {turns,chooseReply,claimBateu,gate} from '../src/core/bateu.mjs';
let s=r.initial();const act=a=>{const x=r.transition(s,a);assert(x.ok,x.message);s=x.state;assert(validState(s));};assert(!r.transition(s,{type:'bateu',route:'end'}).ok);
function make(f,l){if(l===1){act({type:'spawn',family:f});return;}make(f,l-1);make(f,l-1);const [from,to]=s.board.flatMap((v,i)=>v?.kind==='item'&&v.family===f&&v.level===l-1?[i]:[]);act({type:'move',from,to});}
for(const o of r.orders){for(const q of o.requirements)make(q.family,q.level);act({type:'deliver',id:o.id});const c=r.pendingScene(s);if(c)act({type:'scene',id:c.id});if(s.unlockedScenes.includes(gate))break;}
const v2={saveVersion:2,catalogVersion:'campaign-0.6',contentVersion:'campaign-0.6',state:legacyBoard(s)};assert.deepEqual(decode(v2),s);for(const route of ['humor','interest','friendship','end']){let t=0,x;do{x=chooseReply(t,route);assert(x);t=x.next;}while(!x.done);assert(t<=turns.length);const n=claimBateu(s,route);assert(validState(n));assert.equal(n.coins,s.coins+5);assert.deepEqual(decode(encode(n)),n);assert(!r.transition(n,{type:'bateu',route}).ok);}
act({type:'bateu',route:'friendship'});assert(!validState({...s,coins:s.coins+5}));assert(!validState({...s,bateu:{claimId:'bad',route:'friendship'}}));console.log('PASS Bateu gates, every route, migration, unique reward and validation');
