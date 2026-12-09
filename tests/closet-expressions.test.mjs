import {closetExpressionOptions,closetPreviewCandidates,expressionLabels} from '../src/ui/closet-expressions.mjs';
import {defaults,looks} from '../src/core/avatar-profile.mjs';
import {expressionFrames,expressionPath,availableArt} from '../src/ui/e01-story.mjs';
import assert from 'node:assert/strict';
for(const look of Object.keys(looks)){
 const p={...defaults,look},options=closetExpressionOptions(p);
 assert.deepEqual(options,look==='preset-a'?['neutral']:['neutral',...expressionFrames.Davi]);
 for(const e of ['neutral',...expressionFrames.Davi,'invalid']){
  const path=expressionPath('Davi',e,look);
  const candidates=closetPreviewCandidates(p,e);
  assert.equal(candidates[0],path&&availableArt.has(path)?path:looks[look].portrait);
  if(candidates[0]!==looks[look].portrait)assert.equal(candidates[1],looks[look].portrait);
  assert.ok(!candidates.some(x=>look==='work'?x.includes('party'):look==='party'?x.includes('work'):x.includes('party')||x.includes('work')));
 }
 assert.deepEqual(closetExpressionOptions(p,new Set()),['neutral']);
}
assert.equal(Object.keys(expressionLabels).length,7);
assert.deepEqual(defaults,{version:1,look:'preset-a',backdrop:'coral'});
console.log('PASS closet expression selection, registration, fallback and profile invariance');
