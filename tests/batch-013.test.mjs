import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {journeyArt,activityArt,mapPositions} from '../src/ui/batch013-art.mjs';
const root=new URL('../',import.meta.url);
const manifest=JSON.parse(readFileSync(new URL('docs/ASSET_MANIFEST.json',root),'utf8'));
test('B013 previews are real PNGs of the expected size and are registered without final approval',()=>{
 for(const art of manifest.batch013.previews){
  const png=readFileSync(new URL(art.path,root));
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),768);assert.equal(png.readUInt32BE(20),512);
  assert.equal(png.length,art.bytes);
  assert.ok(art.artistic!=='approved');
 }
 for(const art of [journeyArt,...Object.values(activityArt)]) assert.ok(existsSync(new URL('public/assets/'+art.path,root)));
 assert.deepEqual(Object.keys(activityArt),['date','bar','show']);
 assert.equal(manifest.batch013.previews.find(p=>p.id==='B013-05').usage,'qa_only');
});
test('map has ten distinct positions, within the image and separated at 300 x 200 CSS pixels',()=>{
 assert.equal(mapPositions.length,10);
 for (const [i,[x,y]] of mapPositions.entries()){
  assert.ok(x>=10&&x<=90&&y>=12&&y<=88);
  for(const [xx,yy] of mapPositions.slice(i+1)) assert.ok(Math.abs(x-xx)*3>=44||Math.abs(y-yy)*2>=44);
 }
});
