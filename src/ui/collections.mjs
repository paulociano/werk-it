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
function illustration(parent,path,title) {
 const figure=document.createElement('figure');
 const caption=document.createElement('figcaption');
 caption.textContent=title;
 const img=new Image();
 img.loading='lazy';
 img.alt='';
 img.onerror=()=>img.remove();
 img.src=base+path+'.webp';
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
   for(const [key,title] of cast) illustration(gallery,'cast/'+key,title);
 };
 root.append(heading,shelf,gallery);
}
