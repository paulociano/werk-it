import {festival,partners} from '../core/festival.mjs';

export function festivalArt(order) {
 return '../public/assets/festival/'+order.art+'.webp';
}

export function renderFestival(container,f,commit,completed=false) {
 const count=f?.count??0;
 const order=festival[count];
 const node=(tag,label,parent=container)=>{
  const el=document.createElement(tag);
  el.textContent=label;
  parent.append(el);
  return el;
 };
 container.replaceChildren();
 const art=node('img','');
 art.src=completed ? festivalArt(festival[count-1]) : '../public/assets/festival/season02_journey_map.webp';
 art.alt=completed ? festival[count-1].title : 'Mapa de Nova Aurora e da Orla do Lago';
 art.onerror=()=>{art.hidden=true;};
 node('strong',count+' de '+festival.length+' episódios concluídos'+(f?' · Direção com '+partners[f.partner]:''));
 const ending=f?.partner==='venus' ?
  'Vênus — O coral da plateia abriu a noite. A cidade inteira cantou o refrão que eu esqueci.' :
  'Jade — Vira a capa, Davi. Tem o nome de cada costureira bordado no mapa.';
 const result=(entry,i)=>entry.outro+(i===festival.length-1?' '+ending:'');
 if (completed || !order) {
  const previous=festival[count-1];
  node('h3',previous.title+' · +'+previous.coins+' moedas');
  node('p',result(previous,count-1));
 }
 function button(label,active,partner){
  const control=node('button',label);
  control.type='button';
  control.onclick=()=>commit({type:'festival',active,partner});
 }
 if (order) {
  node('h3',(count+1)+'. '+order.title);
  node('p',order.intro);
  if (!f) {
   node('p','Escolha a direção da temporada. Isso muda os pedidos dos episódios 2 e 10 e a cena final. A escolha fica salva.');
   button('Jade · figurino e costura',true,'jade');
   button('Vênus · performance e palco',true,'venus');
  } else if (f.active) button('Pausar e voltar ao Último Salto',false);
  else button('Retomar o festival',true);
 } else node('h3','Temporada 02 concluída!');
 node('h3','Roteiro da Orla');
 festival.forEach((entry,i)=>{
  if (i>=count) {
   node('p',(i===count?'Agora · ':'Em breve · ')+(i+1)+'. '+entry.title);
   return;
  }
  const details=node('details','');
  node('summary','✓ '+(i+1)+'. '+entry.title,details);
  node('p',entry.intro,details);
  node('p',result(entry,i),details);
 });
}
