import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function start({reduced=false,offline=false,stall=false}={}){
 const timers=new Map(),entry={},loader={
  querySelector:()=>({decode:async()=>{if(offline)throw Error('offline');}}),
  classList:{remove:name=>{loader.started=name==='waiting';}}
 };
 runInNewContext(script,{
  document:{querySelector:s=>s==='.start'?entry:loader},
  setTimeout(fn,time){timers.set(time,fn);return time;},
  clearTimeout:id=>timers.delete(id),
  matchMedia:()=>({matches:reduced}),
  fetch:url=>{
   if(stall)return new Promise(()=>{});
   if(offline)return Promise.reject(Error('offline'));
   return Promise.resolve({arrayBuffer:()=>new ArrayBuffer(0)});
  }
 });
 return {entry,loader,timers};
}
test('landing page only links to the game and reveals Entrar after the wig cycle',async()=>{
 assert.deepEqual(html.match(/<a\s[^>]*>[^<]*<\/a>/g),['<a class="start" href="./episode-01/?v=0.37">Entrar</a>']);
 assert.doesNotMatch(html,/location\.|Protótipo e testes|Combine dois itens/);
 assert.ok(existsSync(new URL('../public/assets/ui/wig-loader.webp',import.meta.url)));
 const {entry,loader,timers}=start();
 assert.equal(entry.hidden,true);
 assert.equal(loader.hidden,false);
 assert.equal(timers.has(2400),false);
 await new Promise(setImmediate);
 assert.equal(loader.started,true);
 timers.get(2400)();
 await new Promise(setImmediate);
 assert.equal(entry.hidden,false);
 assert.equal(loader.hidden,true);
 assert.equal(timers.has(6000),false);
});
test('reduced motion skips delay and stalled or failed requests cannot trap the player',async()=>{
 const slow=start({stall:true});
 slow.timers.get(6000)();
 assert.equal(slow.entry.hidden,false);
 const offline=start({offline:true,reduced:true});
 await new Promise(setImmediate);
 offline.timers.get(0)();
 await new Promise(setImmediate);
 assert.equal(offline.entry.hidden,false);
});

test('both entry points use the aligned three-frame WebP and honor reduced motion',()=>{
 const boot=readFileSync(new URL('../episode-01/index.html',import.meta.url),'utf8');
 for(const page of [html,boot]){
  assert.match(page,/ui\/wig-loader\.webp/);
  assert.match(page,/ui\/wig-loader\.css/);
 }
 const css=readFileSync(new URL('../public/assets/ui/wig-loader.css',import.meta.url),'utf8');
 assert.match(css,/prefers-reduced-motion:no-preference/);
 const data=readFileSync(new URL('../public/assets/ui/wig-loader.webp',import.meta.url));
 assert.equal(data.toString('ascii',8,16),'WEBPVP8X');
 assert.equal(data.readUIntLE(24,3)+1,960);
 assert.equal(data.readUIntLE(27,3)+1,360);
 assert.ok(data[20]&16);
});
