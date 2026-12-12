import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {festival} from '../src/core/festival.mjs';
import {festivalLines} from '../src/ui/festival-portraits.mjs';
test('director cues preserve all dialogue, including changes of speaker',()=>{
 for(const entry of festival)for(const part of ['intro','outro']){
  const lines=festivalLines(entry[part],entry.id,part);
  assert.equal(lines.map(l=>l.line).join(' '),entry[part]);
  for(const {partner,expression} of lines)if(partner)assert.ok(expression);
 }
 assert.deepEqual(festivalLines(festival[6].outro,'s02e07','outro').map(l=>l.partner),['jade','venus',undefined]);
});
test('both directors have portraits and all six reaction files',()=>{
 for(const name of ['jade','venus']){
  for(const suffix of ['portrait_neutral',...['laugh','surprise','shade','concern','determination','emotion'].map(x=>'expressions/'+x)])
   assert.ok(existsSync(new URL('../public/assets/characters/'+name+'_'+suffix+'.webp',import.meta.url)));
 }
});
