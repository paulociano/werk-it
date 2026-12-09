import {auditAtlas} from '../src/ui/atlas-qa.mjs';
function checks(audit){
 const w=1536,h=1024,p=new Uint8Array(w*h*4);let count=0;
 function assert(c,m){if(!c)throw Error(m);count++;}
 function set(i,x,y,a){p[((Math.floor(i/3)*512+y)*w+i%3*512+x)*4+3]=a;}
 assert(!audit(p,w,h).pass,'empty atlas rejected');
 for(let i=0;i<6;i++){set(i,40,40,255);set(i,471,471,255);}
 let r=audit(p,w,h);assert(r.pass,'six valid frames');assert(r.frames.every(f=>f.padding.join()==='40,40,40,40'),'inclusive exact margin');
 set(0,39,100,1);r=audit(p,w,h);assert(!r.pass&&r.frames[0].unsafe===1,'alpha 1 fails strict gate');assert(r.frames[0].visibleBounds.join()==='40,40,471,471','diagnostic threshold separate');set(0,39,100,0);
 set(5,472,100,255);assert(!audit(p,w,h).frames[5].pass,'right margin');set(5,472,100,0);
 set(2,100,39,255);assert(!audit(p,w,h).frames[2].pass,'top margin');set(2,100,39,0);
 set(3,100,472,255);assert(!audit(p,w,h).frames[3].pass,'bottom margin');set(3,100,472,0);
 assert(audit(p,w,h).pass,'valid after cleanup');
 let thrown=false;try{audit(p,1024,1536)}catch{thrown=true}assert(thrown,'dimension mismatch');
 thrown=false;try{audit(p,w,h,256)}catch{thrown=true}assert(thrown,'invalid margin');
 return count;
}
console.log('PASS '+checks(auditAtlas)+' atlas QA checks');
