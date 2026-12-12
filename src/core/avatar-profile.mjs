import {expressionPath} from '../ui/e01-story.mjs';
import {backdrops} from './backdrops.mjs';
export {backdrops};

// The local profile stores the selected look. The campaign save stores purchases.
export const PROFILE_KEY='werk-it.avatar.v1';
export const PROFILE_VERSION=1;
export const looks=Object.freeze({
 'preset-a':Object.freeze({label:'Mudança, meu amor',description:'Camiseta coral · cabelo ondulado',portrait:'characters/davi_portrait_neutral_1024.png',available:true}),
 'work':Object.freeze({label:'Freela e boleto',description:'Camisa verde-petróleo · camiseta creme',portrait:'characters/davi_work_portrait.png',available:true}),
 gym:Object.freeze({label:'Treino de diva',description:'Regata azul e toalha',portrait:'characters/davi_gym_portrait.webp',available:true}),
 brunch:Object.freeze({label:'Brunch tropical',description:'Camisa floral',portrait:'characters/davi_brunch_portrait.webp',available:true}),
 gala:Object.freeze({label:'Gala na Orla',description:'Blazer ameixa e paetês',portrait:'characters/davi_gala_portrait.webp',available:true}),
 'party':Object.freeze({label:'A noite é nossa',description:'Camisa de cetim violeta',portrait:'characters/davi_party_portrait.png',available:true})
});
export const defaults=Object.freeze({version:PROFILE_VERSION,look:'preset-a',backdrop:'coral'});
const validLook=id=>typeof id==='string'&&Object.hasOwn(looks,id)&&looks[id].available;
const validBackdrop=id=>typeof id==='string'&&Object.hasOwn(backdrops,id);
export function validProfile(p){return !!p&&p.version===PROFILE_VERSION&&validLook(p.look)&&validBackdrop(p.backdrop);}
export function readProfile(storage){
 try{
  const raw=storage.getItem(PROFILE_KEY);
  if(raw===null)return {profile:{...defaults},status:'new'};
  const p=JSON.parse(raw);
  if(Number.isInteger(p?.version)&&p.version>PROFILE_VERSION)return {profile:{...defaults},status:'future'};
  if(!validProfile(p))return {profile:{...defaults},status:'invalid'};
  return {profile:{version:PROFILE_VERSION,look:p.look,backdrop:p.backdrop},status:'ok'};
 }catch{return {profile:{...defaults},status:'unavailable'};}
}
export function writeProfile(storage,p){
 if(!validProfile(p))return {ok:false,status:'invalid'};
 try{
  const old=storage.getItem(PROFILE_KEY);
  if(old!==null){let parsed;try{parsed=JSON.parse(old)}catch{}
   if(Number.isInteger(parsed?.version)&&parsed.version>PROFILE_VERSION)return {ok:false,status:'future'};
  }
  storage.setItem(PROFILE_KEY,JSON.stringify({version:PROFILE_VERSION,look:p.look,backdrop:p.backdrop}));
  return {ok:true,status:'ok'};
 }catch{return {ok:false,status:'unavailable'};}
}
export function updateProfile(p,patch){
 const next={version:PROFILE_VERSION,look:patch.look??p.look,backdrop:patch.backdrop??p.backdrop};
 return validProfile(next)?next:null;
}
export function daviPortrait(p){return looks[validLook(p?.look)?p.look:defaults.look].portrait;}

// Expression crops are outfit-specific. Base expressions must never override a new look.
export function daviPortraitCandidates(profile,line,registered=[]){
 const look=validLook(profile?.look)?profile.look:defaults.look;
 const neutral=daviPortrait(profile);
 const approved=new Set(registered), expression=expressionPath('Davi',line.expression,look);
 const candidates=[...(expression&&approved.has(expression)?[expression]:[]),neutral,...(look===defaults.look?[line.portrait]:[])];
 return [...new Set(candidates.filter(Boolean))];
}
