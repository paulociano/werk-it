import {legacyBoard} from './legacy-board.mjs';
import {rules as r} from '../src/core/campaign.mjs';
import {rules as old} from '../src/core/e01.mjs';
import {encode as oldEncode} from '../src/core/save.mjs';
import {encode,decode,validState} from '../src/core/campaign-save.mjs';
function check(x,m){if(!x)throw Error(m);console.log('PASS '+m);}
const act=(s,a)=>{const x=r.transition(s,a);if(!x.ok)throw Error(x.message);if(!validState(x.state))throw Error('invalid state '+a.type);return x.state;};
const indices=(s,f,l)=>s.board.flatMap((v,i)=>v?.kind==='item'&&v.family===f&&v.level===l?[i]:[]);
function create(s,f,l){if(l===1){if(!s.energy&&!s.free)s=act(s,{type:'rest'});return act(s,{type:'spawn',family:f});}s=create(s,f,l-1);s=create(s,f,l-1);const [from,to]=indices(s,f,l-1);return act(s,{type:'move',from,to});}
let s=r.initial();check(validState(s),'initial');check(!r.transition(s,{type:'spawn',family:'beauty'}).ok&&!r.transition(s,{type:'spawn',family:'fashion'}).ok,'locked generators');check(JSON.stringify(decode(oldEncode(old.initial())))===JSON.stringify(s),'legacy new save migration');
for(const o of r.orders){for(const q of o.requirements)s=create(s,q.family,q.level);s=act(s,{type:'deliver',id:o.id});check(!r.transition(s,{type:'deliver',id:o.id}).ok,'no duplicate '+o.id);const c=r.pendingScene(s);if(c){s=act(s,{type:'scene',id:c.id});check(!r.transition(s,{type:'scene',id:c.id}).ok,'no duplicate '+c.id);}if(o.id==='o05'){check(s.board[5].family==='beauty'&&s.board[6].kind==='locked','beauty only after E01');const legacy={...s,board:s.board.map((v,i)=>i===5?{kind:'locked'}:v)};check(JSON.stringify(decode(oldEncode(legacyBoard(legacy))))===JSON.stringify(s),'completed E01 migration');}if(o.id==='o10'){const v3={saveVersion:3,catalogVersion:'campaign-0.8',contentVersion:'campaign-0.8',state:legacyBoard(s)};check(JSON.stringify(decode(v3))===JSON.stringify(s),'E02 completed v3 migration');check(r.nextOrder(s)?.id==='o11','E03 starts after E02 final');}if(o.id==='o06')check(s.board[6].family==='fashion','fashion after gate');if(o.id==='o13'){
 const v4={saveVersion:4,catalogVersion:'campaign-0.8',contentVersion:'campaign-0.10',state:legacyBoard(s)};
 check(JSON.stringify(decode(v4))===JSON.stringify(s),'E03 completed v4 migration');
 check(r.nextOrder(s)?.id==='o14','E04 starts after E03 final');
 check(s.coins===255&&s.energy===42,'E01–E03 economy preserved');
}
check(JSON.stringify(decode(encode(s)))===JSON.stringify(s),'save roundtrip '+o.id);}
check(s.completed.length===27&&s.unlockedScenes.length===22&&s.stars===0&&s.coins===682&&s.energy===2,'complete route rewards and energy');check(!r.nextOrder(s)&&!r.pendingScene(s),'campaign complete');

// The old families can be present in the bag, board and discovery history at once.
let current = act(s,{type:'spawn',family:'toys'});
let from = current.board.findIndex(item=>item?.kind==='item'&&item.family==='toys');
current = act(current,{type:'store',from,slot:2});
current = act(current,{type:'spawn',family:'cruising'});
const oldFamily = {toys:'tech',cruising:'stage'};
const toV5Item = item => oldFamily[item?.family] ? {...item,family:oldFamily[item.family]} : item;
const v5 = {
 saveVersion:5,catalogVersion:'campaign-0.11',contentVersion:'campaign-0.11',
 state:legacyBoard({
  ...current,
  inventory:current.inventory.map(toV5Item),
  board:current.board.map(toV5Item),
  discovered:current.discovered.map(id=>id.replace(/^item\.(toys|cruising)\./,(_,family)=>'item.'+oldFamily[family]+'.'))
 })
};
check(JSON.stringify(decode(v5))===JSON.stringify(current),'v5 family migration preserves slots, IDs, levels, discoveries and progress');
check(encode(decode(v5)).saveVersion===8,'migrated save exports as v8');
check(!decode({...v5,state:legacyBoard(current)}),'v5 rejects new-family payloads');
check(!decode({...encode(current),state:v5.state}),'v8 rejects old-family payloads');
