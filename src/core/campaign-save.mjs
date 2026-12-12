import {festivalBonus} from './festival.mjs';
import {encoreEarnings} from './encore.mjs';
import {lifeBonus,stories,progress} from "./life.mjs";
import {rules as r,installGenerators} from './campaign.mjs';
import {decode as decodeLegacy} from './save.mjs';
import {activateGenerators} from './e02-content.mjs';
import {validBateu,reward} from './bateu.mjs';
import {validActivities} from './activities.mjs';
import {backdropSpending} from './backdrops.mjs';
export const VERSION=9;
const catalogVersion='campaign-0.12';
const contentVersion='campaign-0.32';
const int=(v,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const prefix=(a,b)=>Array.isArray(a)&&a.length<=b.length&&b.slice(0,a.length).every((v,i)=>v===a[i]);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function validState(s){
 if(!s||!int(s.revision)||!int(s.nextId,1)||!int(s.energy,0,100)||!int(s.free,0,2)||!int(s.coins)||!int(s.xp)||!int(s.stars))return false;
 if(s.energySince!==undefined&&(!int(s.energySince)||s.energy===100))return false;
 if(!Array.isArray(s.board)||s.board.length!==r.boardSize||!Array.isArray(s.inventory)||s.inventory.length!==8)return false;
 if(!prefix(s.completed,r.orders.map(o=>o.id))||!prefix(s.unlockedScenes,r.scenes.map(c=>c.id)))return false;
 const defs=Object.values(r.catalog).flat(),known=new Set(defs.map(d=>d.id));
 if(!Array.isArray(s.discovered)||new Set(s.discovered).size!==s.discovered.length||!s.discovered.every(d=>known.has(d)))return false;
 const earnings=lifeBonus(s);
 if(earnings===null)return false;
 if(s.lifeIntros!==undefined){
  if(!s.lifeIntros||typeof s.lifeIntros!=='object'||Array.isArray(s.lifeIntros))return false;
  for(const [family,count] of Object.entries(s.lifeIntros)){
   if(!Object.hasOwn(stories,family)||!int(count,1,Math.min(3,progress(s,family)+1)))return false;
   const gate=stories[family].after;
   if(gate&&!s.unlockedScenes.includes(gate))return false;
  }
 }
 const ids=new Set();
 const base=r.initial();
 for(const story of Object.values(stories))base.board[story.cell]=null;
 const fixed=installGenerators(activateGenerators({...base,unlockedScenes:s.unlockedScenes,life:s.life})).board;
 function item(v){if(v===null)return true;if(!v||v.kind!=='item'||!Object.hasOwn(r.catalog,v.family)||progress(s,v.family)===3||!int(v.level,1,r.catalog[v.family].length)||!int(v.id,1,s.nextId-1)||ids.has(v.id)||!s.discovered.includes(r.catalog[v.family][v.level-1].id))return false;ids.add(v.id);return true;}
 for(let i=0;i<r.boardSize;i++){const v=s.board[i],f=fixed[i];if(f){if(!v||v.kind!==f.kind||v.family!==f.family)return false;}else if(!item(v))return false;}
 if(!s.inventory.every(item))return false;
 for(const d of defs){if(s.discovered.includes(d.id)&&((d.family==='beauty'&&!s.unlockedScenes.includes('s01e01.s05'))||(d.family==='fashion'&&!s.unlockedScenes.includes('s01e02.fashion'))))return false;}
 // A single delivery may queue several scenes, but never unlock the next episode.
 if(s.completed.length>r.episodeEnd(s))return false;
 if(r.scenes.some(c=>s.unlockedScenes.includes(c.id)&&!s.completed.includes(c.after)))return false;
 if(r.orders.slice(0,s.completed.length).some(o=>o.requirements.some(q=>!r.generatorAvailable(s,q.family))))return false;
 for(const [family,g] of Object.entries(r.generators)){
  if(g.after&&!s.unlockedScenes.includes(g.after)&&r.catalog[family].some(d=>s.discovered.includes(d.id)))return false;
 }
 const bonus=encoreEarnings(s);
 const festivalCoins=festivalBonus(s);
 if(festivalCoins===null||bonus===null)return false;
 const spent=backdropSpending(s.ownedBackdrops);
 if(spent===null||!validBateu(s)||!validActivities(s))return false;
 const orders=r.orders.slice(0,s.completed.length),scenes=r.scenes.slice(0,s.unlockedScenes.length);
 return s.coins===orders.reduce((v,o)=>v+o.coins,0)+(s.bateu?reward:0)+bonus+festivalCoins+earnings-spent&&s.stars===orders.reduce((v,o)=>v+o.stars,0)-scenes.reduce((v,c)=>v+c.cost,0)&&s.xp===orders.reduce((v,o)=>v+o.xp,0)+defs.filter(d=>d.level>1&&s.discovered.includes(d.id)).length;
}
export function encode(state){if(!validState(state))throw Error('Estado inválido.');const keys=['revision','board','inventory','nextId','energy','free','coins','xp','stars','discovered','completed','unlockedScenes'];if(state.life)keys.push('life');if(state.lifeIntros)keys.push('lifeIntros');if(state.bateu)keys.push('bateu');if(state.activities)keys.push('activities');if(state.ownedBackdrops)keys.push('ownedBackdrops');if(state.energySince!==undefined)keys.push('energySince');if(state.festival)keys.push('festival');if(state.encoreCount)keys.push('encoreCount');return {saveVersion:VERSION,catalogVersion,contentVersion,state:JSON.parse(JSON.stringify(Object.fromEntries(keys.map(k=>[k,state[k]]))))};}
const v5Families = {tech:'toys', stage:'cruising'};

function migrateV5(state){
 if(!Array.isArray(state?.board)||!Array.isArray(state.inventory)||!Array.isArray(state.discovered))return null;
 function rename(item){
  return item?.kind==='item'&&Object.hasOwn(v5Families,item.family) ? {...item,family:v5Families[item.family]} : item;
 }
 const newFamilies=Object.values(v5Families);
 if([...state.board,...state.inventory].some(item=>item?.kind==='item'&&newFamilies.includes(item.family))
  ||state.discovered.some(id=>typeof id==='string'&&newFamilies.some(family=>id.startsWith('item.'+family+'.'))))return null;
 return {
  ...state,
  board:state.board.map(rename),
  inventory:state.inventory.map(rename),
  discovered:state.discovered.map(id=>typeof id==='string' ? id.replace(/^item\.(tech|stage)\./,(_,family)=>'item.'+v5Families[family]+'.') : id)
 };
}

function expandBoard(state){
 if(!Array.isArray(state?.board)||state.board.length!==63||!Array.isArray(state.unlockedScenes)||state.life!==undefined)return null;
 if(!Array.isArray(state.discovered)||state.discovered.some(id=>typeof id==='string'&&Object.hasOwn(stories,id.split('.')[1])))return null;
 const board=Array(r.boardSize).fill(null);
 for(let i=0;i<63;i++)board[Math.floor(i/7)*r.columns+i%7]=state.board[i];
 return installGenerators({...state,board});
}
export function decode(v){
 if(v?.saveVersion===1){
  const old=decodeLegacy(v);
  if(!old)return null;
  const next=expandBoard(activateGenerators(old));
  return validState(next)?next:null;
 }
 if(v?.saveVersion===VERSION&&v.catalogVersion===catalogVersion&&v.contentVersion===contentVersion){
  return validState(v.state)?encode(v.state).state:null;
 }
 if(v?.saveVersion===8&&v.catalogVersion===catalogVersion&&v.contentVersion==='campaign-0.29'){
  const old=v.state;
  if(!Array.isArray(old?.board)||old.board.length!==88||!Array.isArray(old.unlockedScenes))return null;
  if(!Array.isArray(old.discovered)||old.discovered.some(id=>/^item\.(gym|pride)\./.test(id)))return null;
  for(const family of ['gym','pride'])if(old.life?.[family]!==undefined||old.lifeIntros?.[family]!==undefined)return null;
  // Only append the new row. Existing cells must still pass normal save validation.
  const board=[...old.board,...Array(r.boardSize-old.board.length).fill(null)];
  const fixed=installGenerators({...old,board}).board;
  const next={...old,board:old.board.concat(fixed.slice(old.board.length))};
  return validState(next)?encode(next).state:null;
 }
 if(!int(v?.saveVersion,2,7))return null;
 const expanded=expandBoard(v.state);
 if(!expanded)return null;
 v={...v,state:expanded};
 if(v.saveVersion===7&&v.catalogVersion===catalogVersion&&v.contentVersion==='campaign-0.13'){
  return validState(expanded)?encode(expanded).state:null;
 }
 if(v?.state?.festival!==undefined||v?.state?.encoreCount!==undefined||v?.state?.ownedBackdrops!==undefined)return null;
 if(v?.saveVersion===6&&v.catalogVersion===catalogVersion&&v.contentVersion==='campaign-0.12'){
  return validState(v.state)?encode(v.state).state:null;
 }
 if(v?.saveVersion===5&&v.catalogVersion==='campaign-0.11'&&v.contentVersion==='campaign-0.11'){
  const migrated=migrateV5(v.state);
  return validState(migrated)?encode(migrated).state:null;
 }
 const version={
  2:{catalog:'campaign-0.6',content:'campaign-0.6',orders:10,scenes:6},
  3:{catalog:'campaign-0.8',content:'campaign-0.8',orders:10,scenes:6},
  4:{catalog:'campaign-0.8',content:'campaign-0.10',orders:13,scenes:8}
 };
 const legacy=int(v?.saveVersion)&&Object.hasOwn(version,v.saveVersion)?version[v.saveVersion]:null;
 const state=v?.state;
 if(legacy&&v.catalogVersion===legacy.catalog&&v.contentVersion===legacy.content
    &&state?.activities===undefined&&(v.saveVersion!==2||state?.bateu===undefined)
    &&validState(state)&&state.completed.length<=legacy.orders&&state.unlockedScenes.length<=legacy.scenes){
  return encode(state).state;
 }
 return null;
}
export function inspect(record){
 if(record==null)return {status:'new',state:r.initial()};
 if(record.current?.saveVersion>VERSION||record.backup?.saveVersion>VERSION)return {status:'future',state:null};
 const current=decode(record.current);if(current)return {status:'ok',state:current};
 const backup=decode(record.backup);return backup?{status:'recover',state:backup}:{status:'corrupt',state:null};
}
export function nextRecord(previous,state){return {current:encode(state),backup:decode(previous?.current)?previous.current:decode(previous?.backup)?previous.backup:null};}
export function openStore(idb=globalThis.indexedDB){
 return new Promise((resolve,reject)=>{if(!idb){reject(Error('Armazenamento indisponível.'));return;}const q=idb.open('werk-it-e01',1);q.onupgradeneeded=()=>q.result.createObjectStore('saves');q.onerror=()=>reject(q.error);q.onblocked=()=>reject(Error('Banco bloqueado por outra aba.'));q.onsuccess=()=>{const db=q.result;db.onversionchange=()=>db.close();resolve({
 read:()=>new Promise((yes,no)=>{const tx=db.transaction('saves','readonly'),get=tx.objectStore('saves').get('slot');get.onsuccess=()=>yes(get.result??null);get.onerror=()=>no(get.error);tx.onabort=()=>no(tx.error);}),
 write:(expected,state)=>new Promise((yes,no)=>{const tx=db.transaction('saves','readwrite'),os=tx.objectStore('saves'),get=os.get('slot');let result,reason;tx.oncomplete=()=>yes(result);tx.onabort=()=>no(reason??tx.error??Error('Gravação interrompida.'));get.onsuccess=()=>{try{const previous=get.result??null;if(!same(previous,expected))throw Error('Outra aba alterou a partida. Recarregue.');result=nextRecord(previous,state);os.put(result,'slot');}catch(e){reason=e;tx.abort();}};})
 });};});
}
