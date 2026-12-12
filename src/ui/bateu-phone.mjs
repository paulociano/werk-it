import {profiles,chooseReply} from '../core/bateu.mjs';
import {playCue} from './game-audio.mjs';
import {tile,portraitUrl} from './collections.mjs';

export function installPhone({getState,commit}){
 const by=id=>document.getElementById(id);
 const dialog=by('phoneDialog'),chat=by('phoneChat'),choices=by('phoneChoices');
 const scroll=by('phoneScroll'),people=by('phonePeople'),face=by('phoneFace');
 const status=by('phoneStatus'),replay=by('phoneReplay');
 let turn=0,finished=false,busy=false,active='caio';
 function msg(text,self=false){
  const p=document.createElement('p');
  p.className='chat-message'+(self?' self':'');
  p.textContent=text;
  chat.append(p);
  return p;
 }
 function showTurn(){
  const t=profiles[active].turns[turn],question=msg(t.text);
  choices.replaceChildren(...t.choices.map(([route,label])=>{
   const button=document.createElement('button');
   button.textContent=label;
   button.onclick=()=>reply(route);
   return button;
  }));
  if(turn===0){
   scroll.scrollTop=0;
   scroll.focus({preventScroll:true});
  }else{
   question.tabIndex=-1;
   question.focus({preventScroll:true});
   question.scrollIntoView({block:'start'});
  }
 }
 function start(key){
  if(busy)return;
  active=key;
  turn=0;
  finished=false;
  chat.replaceChildren();
  replay.hidden=true;
  const profile=profiles[key];
  for(const button of people.children)button.setAttribute('aria-pressed',String(button.dataset.key===key));
  dialog.querySelector('.phone-profile strong').textContent=profile.name;
  dialog.querySelector('.phone-profile small').textContent=profile.bio;
  face.previousElementSibling.textContent=profile.name[0];
  face.hidden=true;
  face.previousElementSibling.hidden=false;
  face.onerror=()=>{
   face.onerror=()=>{face.hidden=true; face.previousElementSibling.hidden=false;};
   face.src=portraitUrl(key,'neutral');
  };
  face.src='../public/assets/characters/bateu_'+key+'_profile.webp';
  status.textContent=getState().bateu?'Papo livre · recompensa já recebida':'Primeiro papo concluído vale 5 moedas. Romance opcional.';
  showTurn();
 }
 async function reply(route){
  if(finished||busy)return;
  const x=chooseReply(turn,route,profiles[active].turns);
  if(!x)return;
  busy=true;
  const exit=dialog.querySelector('.phone-exit');
  exit.disabled=true;
  try{
   msg(x.answer,true);
   const response=msg(x.response);
   const sticker=document.createElement('span');
   sticker.setAttribute('aria-hidden','true');
   tile(sticker,'bateu_reactions',{humor:0,interest:1,friendship:2,end:5}[route]);
   if(active==='igor'||active==='nando'){
    const reaction=new Image();
    reaction.alt='';
    reaction.className='chat-reaction';
    reaction.onerror=()=>reaction.replaceWith(sticker);
    const mood={humor:'laugh',interest:x.done?'laugh':'surprise',friendship:'neutral',end:'neutral'}[route];
    reaction.src=portraitUrl(active,mood);
    response.append(reaction);
   }else response.append(sticker);
   playCue('message');
   choices.replaceChildren();
   if(!x.done){turn=x.next;showTurn();return;}
   finished=true;
   const claimed=!!getState().bateu;
   const success=claimed||await commit({type:'bateu',route});
   status.textContent=success?(claimed?'Papo concluído · recompensa já recebida.':'Papo concluído · +5 moedas.'):'Falha ao salvar. Confira Bastidores.';
   if(route==='interest'||route==='end'){
    const image=new Image();
    image.alt=route==='interest'?'Deu Bateu!':'Conversa encerrada';
    image.className='phone-result';
    image.src='../public/assets/characters/bateu_'+(route==='interest'?'match':'empty')+'.webp';
    image.onerror=()=>image.remove();
    chat.append(image);
   }
   replay.hidden=false;
   replay.focus();
  }finally{busy=false;exit.disabled=false;}
 }
 for(const [key,profile] of Object.entries(profiles)){
  const button=document.createElement('button');
  button.dataset.key=key;
  button.textContent=profile.name.split(',')[0];
  button.onclick=()=>{if(key!==active)start(key);};
  people.append(button);
 }
 by('openPhone').onclick=()=>{dialog.showModal();start('caio');};
 replay.onclick=()=>start(active);
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
 dialog.querySelector('[data-close]').addEventListener('click',e=>{if(busy)e.stopImmediatePropagation();},true);
}
