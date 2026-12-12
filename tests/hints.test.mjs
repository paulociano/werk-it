import {nextHint} from '../src/core/hints.mjs';
import {rules as r} from '../src/core/campaign.mjs';
import {validState,encode,decode} from '../src/core/campaign-save.mjs';
let count=0;
function check(v,m){if(!v)throw Error(m);count++;}
const act=(s,a)=>{const x=r.transition(s,a);if(!x.ok)throw Error(x.message);return x.state;};
let s=r.initial(), h=nextHint(s,r);
check(h.kind==='spawn'&&h.action.family==='cleaning','first objective');
s=act(s,h.action);s=act(s,nextHint(s,r).action);
check(nextHint(s,r).kind==='merge','merge after two spawns');
const before=JSON.stringify(s);nextHint(s,r);check(JSON.stringify(s)===before,'read-only');
s=act(s,nextHint(s,r).action);check(nextHint(s,r).kind==='deliver','ready order');
s=act(s,nextHint(s,r).action);check(nextHint(s,r).kind==='scene','scene ready');
let rest={...r.initial(),energy:0,free:0};check(nextHint(rest,r).kind==='rest','rest with no energy');
check(nextHint({...rest,free:1},r).kind==='spawn','free spawn at zero energy');
let bag=act(r.initial(),{type:'spawn',family:'cleaning'});let i=bag.board.findIndex(v=>v?.kind==='item');
bag=act(bag,{type:'store',from:i});bag=act(bag,{type:'spawn',family:'cleaning'});
check(nextHint(bag,r).kind==='retrieve','retrieve useful item');
const full={...r.initial(),board:r.initial().board.map((v,i)=>v??{kind:'item',family:'coffee',level:6,id:i+100})};
check(nextHint(full,r).kind==='store','full board with bag space');
check(nextHint({...full,inventory:Array.from({length:8},(_,i)=>({kind:'item',family:'coffee',level:6,id:i+1000}))},r).kind==='full','manual discard only when stuck');
const pair={...full,board:full.board.map((v,i)=>i===1||i===2?{kind:'item',family:'coffee',level:1,id:i+200}:v)};
check(nextHint(pair,r).kind==='merge','full board recovery via merge');
let route=r.initial(),steps=0;
while(steps++<300){
 const raw=JSON.stringify(route),tip=nextHint(route,r);
 check(JSON.stringify(route)===raw,'hint never mutates route state');
 if(tip.kind==='complete')break;
 check(!!tip.action,'action available: '+tip.kind);
 if(tip.kind==='spawn'&&r.generators[tip.action.family].after){
  check(tip.targets.some(target=>target.zone==='board'&&target.index===r.generators[tip.action.family].cell),'board generator target');
 }
 route=act(route,tip.action);check(validState(route),'valid campaign after '+tip.kind);
}
check(route.completed.length===27&&route.unlockedScenes.length===22,'hint-guided entire campaign');
check(JSON.stringify(decode(encode(route)))===JSON.stringify(route),'save roundtrip');
console.log('PASS '+count+' hint checks; '+(steps-1)+' guided actions');
