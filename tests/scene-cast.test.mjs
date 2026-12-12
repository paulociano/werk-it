import test from 'node:test';
import assert from 'node:assert/strict';
import {rules} from '../src/core/campaign.mjs';
import {availableArt} from '../src/ui/e01-story.mjs';
import {sceneSequence} from '../src/ui/scene-sequence.mjs';
import {castFor,createCast} from '../src/ui/scene-cast.mjs';

test('listeners have registered art and stable positions on replay, cuts clear both actors',()=>{
 let pairs=0;
 for(const scene of rules.scenes){
  const steps=sceneSequence(scene);
  let previous=[];
  for(const [i,step] of steps.entries()){
   const actors=castFor(steps,i);
   if(step.kind==='shot')assert.deepEqual(actors,[]);
   else{
    assert.equal(actors[0].speaker,step.line.speaker);
    assert.equal(actors.filter(actor=>actor.active).length,1);
    if(actors.length===2)pairs++;
    assert.equal(new Set(actors.map(actor=>actor.side)).size,actors.length);
    for(const actor of actors){
     assert.ok(availableArt.has(actor.expressionPortrait),step.id+' '+actor.speaker);
     const same=previous.find(a=>a.speaker===actor.speaker);
     if(same)assert.equal(actor.side,same.side,step.id);
    }
   }
   previous=actors;
  }
 }
 assert.ok(pairs>50);
});

test('late images cannot replace a newer line or reappear after closing',t=>{
 const original=globalThis.Image,images=[];
 t.after(()=>{globalThis.Image=original;});
 globalThis.Image=class {
  constructor(){images.push(this);}
  remove(){if(slot.img===this)slot.img=null;}
 };
 const slot={dataset:{side:'left'},classList:{add(){},remove(){},toggle(){}},
  querySelector(tag){return tag==='span'?{}:this.img;},prepend(img){this.img=img;}};
 const cast=createCast({children:[slot]},'/');
 const steps=sceneSequence(rules.scenes[0]);
 cast.show(castFor(steps,0),{});
 cast.show(castFor(steps,1),{});
 images[1].onload();
 images[0].onload();
 assert.equal(slot.img,images[1]);
 cast.show(castFor(steps,2),{});
 cast.reset();
 images[2].onload();
 assert.equal(slot.img,images[1]);
});
