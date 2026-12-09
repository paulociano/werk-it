import {effectFor} from '../src/ui/game-fx.mjs';
import {rules as r} from '../src/core/campaign.mjs';
import {dialogue} from '../src/ui/e01-story.mjs';
import assert from 'node:assert/strict';
let s=r.initial();const act=a=>{const before=s,x=r.transition(s,a);assert(x.ok);s=x.state;return effectFor(before,s,a);};
assert.equal(act({type:'spawn',family:'cleaning'}).kind,'spawn');act({type:'spawn',family:'cleaning'});const [from,to]=s.board.flatMap((v,i)=>v?.kind==='item'?[i]:[]);assert.deepEqual(act({type:'move',from,to}),{kind:'merge',i:to,level:2});assert.deepEqual(act({type:'deliver',id:'o01'}),{kind:'reward',coins:10,stars:1});assert.equal(act({type:'scene',id:'s01e01.s03'}).kind,'scene');for(const c of r.scenes){const lines=dialogue(c);assert(lines.every(l=>l.text&&l.speaker));assert.equal(new Set(lines.map(l=>l.id)).size,lines.length);}for(const f of ['beauty','fashion']){assert(r.catalog[f].every(x=>!x.placeholder));assert(!r.generators[f].placeholder);}console.log('Game presentation contracts OK');
