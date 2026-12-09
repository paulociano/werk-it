import {turns,chooseReply} from '../core/bateu.mjs';
import {playCue} from './game-audio.mjs';
export function installPhone({getState,commit}){
 const by=id=>document.getElementById(id),dialog=by('phoneDialog'),chat=by('phoneChat'),choices=by('phoneChoices'),scroll=by('phoneScroll');let turn=0,finished=false,busy=false;
 function msg(text,self=false){const p=document.createElement('p');p.className='chat-message'+(self?' self':'');p.textContent=text;chat.append(p);return p;}
 function showTurn({initial=false}={}){const t=turns[turn],question=msg(t.text);choices.replaceChildren(...t.choices.map(c=>{const b=document.createElement('button');b.textContent=c[1];b.onclick=()=>reply(c[0]);return b;}));if(initial){scroll.scrollTop=0;scroll.focus({preventScroll:true});}else{question.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});question.tabIndex=-1;question.focus({preventScroll:true});}}
 function start(){turn=0;finished=false;busy=false;chat.replaceChildren();by('phoneReplay').hidden=true;by('phoneStatus').textContent=getState().bateu?'Papo livre · recompensa já recebida':'Conclua o papo e ganhe 5 moedas. Romance é opcional.';showTurn({initial:true});}
 async function reply(route){if(finished||busy)return;const x=chooseReply(turn,route);if(!x)return;busy=true;dialog.querySelector('.phone-exit').disabled=true;msg(x.answer,true);msg(x.response);playCue('message');choices.replaceChildren();if(x.done){finished=true;let success=true;if(!getState().bateu)success=await commit({type:'bateu',route:x.route});by('phoneStatus').textContent=success?(getState().bateu?'Papo concluído · recompensa única registrada.':'Papo concluído.'):'Não foi possível salvar. Abra Bastidores para recuperar a partida.';by('phoneReplay').hidden=false;by('phoneReplay').focus();}else{turn=x.next;showTurn();}busy=false;dialog.querySelector('.phone-exit').disabled=false;}
 by('openPhone').onclick=()=>{dialog.showModal();start();};by('phoneReplay').onclick=start;
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});dialog.querySelector('[data-close]').addEventListener('click',e=>{if(busy)e.stopImmediatePropagation();},true);
}
