import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {rules} from '../src/core/campaign.mjs';
import {dialogue,portraitCandidates} from '../src/ui/e01-story.mjs';
import {sceneSequence} from '../src/ui/scene-sequence.mjs';
import {createSceneBookmark} from '../src/ui/scene-bookmark.mjs';

const scene=id=>rules.scenes.find(s=>s.id===id);
test('every campaign line has an expression and a separate neutral fallback',()=>{
 const speakers=new Set();
 for(const line of rules.scenes.flatMap(dialogue)){
  speakers.add(line.speaker);
  assert.ok(line.expression,line.id);
  const paths=portraitCandidates(line);
  assert.deepEqual(paths,[line.expressionPortrait,line.portrait],line.id);
  for(const path of paths)assert.ok(existsSync(new URL('../public/assets/'+path,import.meta.url)),path);
  assert.deepEqual(portraitCandidates(line,new Set([line.portrait])),[line.portrait]);
 }
 for(const speaker of ['Jade','Vênus','Lúcia','Miguel','Toni','Igor','Nando','César','Alex'])
  assert.ok(speakers.has(speaker),speaker);
});

test('the café cut follows the original fourth line even after the new exchange',()=>{
 const steps=sceneSequence(scene('s01e04.final'));
 assert.equal(steps.at(-1).kind,'shot');
 assert.equal(steps.at(-2).id,'s01e04.final.line4');
 assert.equal(steps.at(-2).line.speaker,'Davi');
 assert.equal(steps.at(-1).place.name,'Bar do Último Salto');
});

test('old and new bookmarks resolve to distinct speakers across the backstage cut',()=>{
 const id='s01e07.final';
 const steps=sceneSequence(scene(id));
 assert.equal(steps[4].kind,'shot');
 const storage={getItem(){return this.value;},setItem(key,value){this.value=value;}};
 for(const [key,name,room] of [['line4','Dália','Bar'],['desabafo','César','Camarim']]){
  createSceneBookmark(storage).save({sceneId:id,stepId:id+'.'+key,revision:12,reopeningPlayed:false});
  const mark=createSceneBookmark(storage).read({revision:12,unlockedScenes:[id]});
  const step=steps.find(s=>s.id===mark.stepId);
  assert.equal(step.line.speaker,name);
  assert.ok(step.place.name.startsWith(room));
  assert.ok(step.line.expressionPortrait.includes(name==='Dália'?'dalia_':'cesar_'));
 }
 for(const s of rules.scenes){
  const ids=sceneSequence(s).map(step=>step.id);
  assert.equal(new Set(ids).size,ids.length,s.id);
 }
});
