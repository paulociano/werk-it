import {milestones} from './achievements.mjs';
const base='../public/assets/';
export function tile(el,sheet,index) {
 el.classList.add('art-tile');
 el.style.backgroundImage='url("'+base+'sheets/'+sheet+'.webp")';
 el.style.backgroundPosition=(index%3*50)+'% '+(index<3?0:100)+'%';
}
export function trophy(el,chapter){
 tile(el,'achievement_season01_'+(chapter<=6?'a':'b'),(chapter-1)%6);
}
const cast=[
 ['venus_drag','Vênus Venenosa'],['nando','Nando'],['lucia','Lúcia'],['jade','Jade Monteiro'],
 ['miguel','Miguel'],['toni','Toni'],['igor','Igor'],['caio','Caio'],['cesar','César'],['alex','Alex']
];
const commonExpressions={
 neutral:'Neutra',laugh:'Gargalhada',surprise:'Surpresa',shade:'Deboche',
 concern:'Preocupação',determination:'Determinação',emotion:'Emoção'
};
const caioExpressions={
 neutral:'Neutra','shy-smile':'Sorriso tímido',laugh:'Gargalhada',surprise:'Surpresa',
 'gentle-irony':'Ironia leve',concern:'Preocupação',determination:'Determinação'
};
export function portraitUrl(key,mood){
 return base+'characters/'+key+(mood==='neutral'?'_portrait_neutral':'_expressions/'+mood)+'.webp';
}
function expressionPicker(img,key,title){
 const picker=document.createElement('select');
 picker.setAttribute('aria-label','Visual de '+title);
 const original=img.src;
 const expressions=key==='caio'?caioExpressions:commonExpressions;
 for(const [value,label] of Object.entries({cast:'Corpo inteiro',...expressions})){
  const option=document.createElement('option');
  option.value=value;
  option.textContent=label;
  picker.append(option);
 }
 picker.onchange=()=>{
  const mood=picker.value;
  img.hidden=false;
  img.alt=title+' · '+(expressions[mood]||'Corpo inteiro');
  img.src=mood==='cast'?original:portraitUrl(key,mood);
 };
 img.onerror=()=>{
  if(picker.value==='cast'){img.hidden=true;return;}
  picker.value='cast';
  picker.onchange();
 };
 img.className='cast-view';
 return picker;
}
function illustration(parent,path,title,key) {
 const figure=document.createElement('figure');
 const caption=document.createElement('figcaption');
 caption.textContent=title;
 const img=new Image();
 img.loading='lazy';
 img.alt='';
 img.onerror=()=>img.remove();
 img.src=base+path+'.webp';
 if(key)
  caption.append(expressionPicker(img,key==='venus_drag'?'venus':key,title));
 figure.append(img,caption);
 parent.append(figure);
}
export function renderAlbum(parent) {
 parent.replaceChildren();
 parent.className='city-album';
 for(const [file,title] of [['apartment_a3','Casa com história'],['club_entry_c2','A fachada reaberta'],['club_dressing_c1','Camarim organizado'],['club_stage_c2','Palco em festa']])
  illustration(parent,'environments/'+file+'_wide',title);
}
export function renderCollections(root,state){
 const shelf=document.createElement('section');
 shelf.className='trophy-grid';
 const heading=document.createElement('h3');
 const unlocked=Object.entries(milestones).filter(([id])=>state.unlockedScenes.includes(id));
 heading.textContent='Glórias Questionáveis · '+unlocked.length+'/10';
 for(const [id,award] of Object.entries(milestones)){
  const earned=state.unlockedScenes.includes(id);
  const cell=document.createElement(earned?'details':'div');
  const label=document.createElement(earned?'summary':'span');
  const badge=document.createElement('span');
  badge.setAttribute('aria-hidden','true');
  if(earned)trophy(badge,award.chapter);
  else tile(badge,'achievement_season01_b',5);
  label.append(badge,earned?award.title:'Episódio '+award.chapter+' · bloqueado');
  cell.append(label);
  if(earned){
   const detail=document.createElement('p');
   detail.textContent=award.detail;
   cell.append(detail);
  }
  shelf.append(cell);
 }
 const gallery=document.createElement('details');
 gallery.className='city-album';
 const summary=document.createElement('summary');
 summary.textContent='Bastidores · Elenco de Nova Aurora';
 gallery.append(summary);
 gallery.ontoggle=()=>{
  if(gallery.open && gallery.childElementCount===1)
   for(const [key,title] of cast) illustration(gallery,'cast/'+key,title,key);
 };
 root.append(heading,shelf,gallery);
}
