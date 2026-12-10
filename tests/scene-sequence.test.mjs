import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {rules} from '../src/core/campaign.mjs';
import {dialogue} from '../src/ui/e01-story.mjs';
import {sceneSequence} from '../src/ui/scene-sequence.mjs';

const stepsByScene = new Map();
for (const scene of rules.scenes) {
 const steps = sceneSequence(scene);
 stepsByScene.set(scene.id,steps);
 assert(steps.length >= scene.lines.length,scene.id);
 assert.deepEqual(steps.filter(step => step.kind === 'line').map(step => step.line),dialogue(scene),scene.id);
 for (const [index,step] of steps.entries()) {
  assert(existsSync(new URL('../public/assets/' + step.place.source,import.meta.url)),scene.id);
  if (step.kind !== 'shot') continue;
  assert.notEqual(step.previous,step.place,scene.id);
  assert.equal(steps[index - 1].place,step.previous,scene.id);
  assert(steps[index - 1].kind === 'line',scene.id);
  if (steps[index + 1]) assert.equal(steps[index + 1].place,step.place,scene.id);
 }
}

const apartment = stepsByScene.get('s01e01.reforma')[1];
assert.equal(apartment.kind,'shot');
assert.equal(apartment.previous.source,'environments/apartment_a0_wide.webp');
assert.equal(apartment.place.source,'environments/apartment_a1_wide.webp');
assert.equal(apartment.cut.motion,'reveal');

const blackout = stepsByScene.get('s01e05.leak').at(-1);
assert.equal(blackout.place.lighting,'dark');

const reopening = stepsByScene.get('s01e10.final')[1];
assert.equal(reopening.kind,'shot');
assert.equal(reopening.previous.source,'environments/club_stage_c0_wide.webp');
assert.equal(reopening.place.source,'environments/club_stage_c3_wide.webp');
assert.equal(reopening.cut.motion,'reveal');
console.log('PASS planos narrativos, artes dos cenários, falas e transições da campanha');
