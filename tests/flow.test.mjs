import test from 'node:test';
import assert from 'node:assert/strict';
import {rules} from '../src/core/campaign.mjs';
import {stories} from '../src/core/life.mjs';
import {sceneClock,readingTime} from '../src/ui/scene-timing.mjs';
import {lifeScene,lifeOutcome} from '../src/ui/life-scenes.mjs';
import {castFor} from '../src/ui/scene-cast.mjs';
import {sceneSequence} from '../src/ui/scene-sequence.mjs';
import {mergePartners} from '../src/ui/quick-merge.mjs';

test('scene clock cancels stale ticks after manual advance, pause or exit',()=>{
 const ticks=[];
 let moves=0;
 const timer=sceneClock(()=>moves++,(fn,ms)=>ticks.push({fn,ms}),()=>{});
 timer.start(3000);
 timer.start(4000);
 ticks[0].fn();
 assert.equal(moves,0);
 ticks[1].fn();
 assert.equal(moves,1);
 timer.start(5000);
 timer.stop();
 ticks[2].fn();
 assert.equal(moves,1);
});

test('story and campaign shots have bounded reading times, all outcomes play in order',()=>{
 const scenes=[...rules.scenes];
 for(const [family,story] of Object.entries(stories)){
  story.chapters.forEach((chapter,i)=>{
   const outcome=lifeOutcome(family,i);
   const steps=sceneSequence(outcome);
   assert.deepEqual(steps.map(s=>s.line.text),chapter.map(line=>line[2]));
   for(const index of [0,1]){
    const actors=castFor(steps,index);
    assert.equal(actors.length,2);
    assert.notEqual(actors[0].speaker,actors[1].speaker);
   }
   scenes.push(outcome,lifeScene(family,i));
  });
 }
 for(const scene of scenes)for(const step of sceneSequence(scene)){
  assert.ok(readingTime(step)>=2400);
  assert.ok(readingTime(step,true)>readingTime(step));
  assert.ok(readingTime(step,true)<=11900);
 }
});

test('quick merge keeps the selected cell, uses the closest partner and respects terminal levels',()=>{
 const state=rules.initial();
 const piece=(id,level=1)=>({kind:'item',family:'pet',level,id});
 state.board[16]=piece(1);
 state.board[17]=piece(2);
 state.board[10]=piece(3);
 state.board[18]=piece(4,2);
 state.board[20]=piece(5,4);
 state.board[21]=piece(6,4);
 state.nextId=7;
 assert.deepEqual(mergePartners(state,16,rules),[17,10]);
 const result=rules.transition(state,{type:'move',from:17,to:16});
 assert.ok(result.ok);
 assert.equal(result.state.board[16].level,2);
 assert.deepEqual(mergePartners(result.state,16,rules),[18]);
 assert.deepEqual(mergePartners(state,20,rules),[]);
 assert.deepEqual(mergePartners(state,0,rules),[]);
});
