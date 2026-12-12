import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function start({reduced=false,offline=false,stall=false}={}){
 const timers=new Map(),entry={},loader={};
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
 assert.deepEqual(html.match(/<a\s[^>]*>[^<]*<\/a>/g),['<a class="start" href="./episode-01/?v=0.36">Entrar</a>']);
 assert.doesNotMatch(html,/location\.|Protótipo e testes|Combine dois itens/);
 assert.ok(existsSync(new URL('../public/assets/ui/wig-loader.svg',import.meta.url)));
 const {entry,loader,timers}=start();
 assert.equal(entry.hidden,true);
 assert.equal(loader.hidden,false);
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
 offline.timers.get(0)();
 await new Promise(setImmediate);
 assert.equal(offline.entry.hidden,false);
});
