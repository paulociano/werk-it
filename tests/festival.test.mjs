import assert from 'node:assert/strict';
import test from 'node:test';
import {rules as r} from '../src/core/campaign.mjs';
import {encode,decode,validState} from '../src/core/campaign-save.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {festival} from '../src/core/festival.mjs';
import {festivalArt} from '../src/ui/festival-view.mjs';
import {existsSync} from 'node:fs';

function play(state,action){
 const result=r.transition(state,action);
 assert.ok(result.ok,JSON.stringify(action)+' '+result.message);
 const saved=decode(encode(result.state));
 assert.deepEqual(saved,result.state);
 return saved;
}
function until(state,done){
 for(let i=0;i<500&&!done(state);i++){
  const hint=nextHint(state,r,{includeEncore:true});
  assert.ok(hint.action,hint.message);
  state=play(state,hint.action);
 }
 assert.ok(done(state));
 return state;
}
const start={type:'festival',active:true,partner:'jade'};
const finale=until(r.initial(),s=>s.unlockedScenes.includes('s01e10.final'));
test('festival gates, malformed data and art',()=>{
 assert.equal(r.transition(r.initial(),start).ok,false);
 assert.equal(r.transition(finale,{...start,partner:'constructor'}).ok,false);
 const f=play(finale,start);
 assert.equal(r.transition(f,start).ok,false);
 assert.equal(validState({...f,festival:{...f.festival,count:1}}),false);
 assert.equal(validState({...f,festival:{...f.festival,count:11}}),false);
 for(const o of festival)assert.ok(existsSync(new URL('../episode-01/'+festivalArt(o),import.meta.url)));
});
for(const partner of ['jade','venus'])test('festival and bis, partner '+partner,()=>{
 let s=play(finale,{...start,partner});
 for(let i=0;i<10;i++){
  const order=r.currentRequest(s);
  assert.equal(order.id,festival[i].id);
  if(i===1)assert.equal(order.requirements[0].family,partner==='jade'?'fashion':'wigs');
  if(i===4){
   s=play(s,{type:'festival',active:false});
   assert.equal(r.currentRequest(s).id,'bis01');
   s=until(s,x=>x.encoreCount===(partner==='jade'?1:4));
   s=play(s,{type:'festival',active:true});
   assert.equal(r.currentRequest(s).id,order.id);
  }
  s=until(s,x=>x.festival.count===i+1);
  assert.equal(r.transition(s,{type:'deliver',id:order.id}).ok,false);
 }
 assert.equal(s.festival.active,false);
 assert.equal(r.transition(s,start).ok,false);
 s=until(s,x=>x.encoreCount===4);
 assert.equal(s.coins,finale.coins+290+60);
 assert.deepEqual(s.completed,finale.completed);
 assert.deepEqual(s.unlockedScenes,finale.unlockedScenes);
 assert.equal(r.currentRequest(s),undefined);
});
