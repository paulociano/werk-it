import {journeyProgress} from '../core/journey.mjs';
import {journeyArt,mapPositions,previewImage} from './batch013-art.mjs';

const locations = {
 apartment:'Apartamento do Davi', 'club-stage':'Palco do Último Salto',
 'club-dressing':'Camarim', cafe:'Café Jasmim', bar:'Bar do Último Salto',
 'club-entry':'Último Salto', reopening:'Último Salto reaberto'
};
const statusLabel = {complete:'Concluído',current:'Em andamento',locked:'Bloqueado',available:'Disponível'};
function element(tag,text,className) {
 const node=document.createElement(tag);
 if (text!==undefined) node.textContent=text;
 if (className) node.className=className;
 return node;
}
export function renderJourney(root,state,config) {
 const view=journeyProgress(state,config);
 const summary=element('div',undefined,'journey-summary');
 summary.append(element('strong',view.finished?'O Último Salto voltou!':view.completed+' de '+view.total+' episódios concluídos'),
  element('span',view.delivered+' de '+view.orders+' pedidos entregues'));
 const meter=element('progress');
 meter.max=view.total; meter.value=view.completed;
 meter.setAttribute('aria-label','Episódios concluídos');
 summary.append(meter);
 const route=element('ol',undefined,'journey-route');
 const stops=new Map();
 for (const chapter of view.chapters) {
  const item=element('li',undefined,'journey-stop');
  item.dataset.status=chapter.status;
  item.tabIndex=-1;
  stops.set(chapter.number,item);
  if(chapter.status==='current') item.setAttribute('aria-current','step');
  const marker=element('span',String(chapter.number).padStart(2,'0'),'journey-marker');
  marker.setAttribute('aria-hidden','true');
  const copy=element('div',undefined,'journey-stop-copy');
  copy.append(element('strong',chapter.title),element('span',statusLabel[chapter.status],'journey-status'));
  if(chapter.status!=='locked') {
   copy.append(element('span',locations[chapter.location] ?? chapter.location),
    element('span',chapter.delivered+'/'+chapter.total+' pedidos'));
   if(chapter.status==='current') copy.append(element('p',chapter.objective));
  }
  item.append(marker,copy); route.append(item);
 }
 const details=element('div',undefined,'journey-details');
 const milestones=element('section');
 milestones.append(element('h3','Reformas'));
 const checklist=element('ul');
 for (const item of view.renovations) checklist.append(element('li',item.title+' · '+(item.done?'Concluída':'Pendente')));
 milestones.append(checklist);
 const extras=element('section');
 extras.append(element('h3','Atividades opcionais'),element('p','Não são necessárias para concluir a história.'));
 const activities=element('ul');
 for (const activity of view.extras) activities.append(element('li',activity.title+' · '+statusLabel[activity.status]));
 extras.append(activities);
 details.append(milestones,extras);
 const map=element('figure',undefined,'journey-map');
 map.hidden=true;
 const picture=element('div',undefined,'journey-map-picture');
 const image=previewImage(journeyArt,{
  onload:()=>{map.hidden=false;},
  onfailure:()=>{map.hidden=true;}
 });
 picture.append(image);
 for (const [index,chapter] of view.chapters.entries()) {
  if(!mapPositions[index]) continue;
  const [x,y]=mapPositions[index];
  const button=element('button',String(chapter.number).padStart(2,'0'),'journey-map-node');
  button.type='button';button.dataset.status=chapter.status;
  button.style.setProperty('--node-x',x+'%');
  button.style.setProperty('--node-y',y+'%');
  button.setAttribute('aria-label','Episódio '+chapter.number+': '+chapter.title+' — '+statusLabel[chapter.status]+'. Ver detalhes.');
  if(chapter.status==='current') button.setAttribute('aria-current','step');
  const badge=element('span',chapter.status==='complete'?'✓':chapter.status==='current'?'•':'○','journey-node-state');
  badge.setAttribute('aria-hidden','true');
  button.append(badge);
  button.onclick=()=>{const stop=stops.get(chapter.number);stop.focus({preventScroll:true});stop.scrollIntoView({block:'nearest',behavior:'instant'});};
  picture.append(button);
 }
 map.append(picture,element('figcaption','Rota ilustrativa · ✓ concluído · • em andamento · ○ bloqueado. Toque em um número para ver o episódio.'));
 root.replaceChildren(summary,element('h3','Rota de Nova Aurora'),map,route,details);
}
