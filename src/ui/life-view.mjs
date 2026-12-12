import {stories,progress,lifeRequest,lifeReward} from '../core/life.mjs';
import {availableArt,expressionPath,portraits} from './e01-story.mjs';
import {daviPortraitCandidates} from '../core/avatar-profile.mjs';
import {loadRuntimeImage} from './runtime-image.mjs';

export function installLife({rules,getState,commit,visual,asset,profile}){
 const by=id=>document.getElementById(id);
 const dialog=by('lifeDialog'),open=by('openLife'),panel=by('lifePanel');
 const families=Object.keys(stories);
 let current='pet',saving=false;
 const ready=family=>!!rules.matches(getState(),lifeRequest(getState(),family));
 const done=family=>progress(getState(),family)===stories[family].chapters.length;
 function node(parent,tag,text){
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
 }
 const controls=families.map(family=>{
  const button=node(by('lifeTabs'),'button','');
  button.type='button';
  button.onclick=()=>{if(!saving){current=family;draw();}};
  return button;
 });
 function showLine(parent,[speaker,expression,text]){
  const row=node(parent,'div','');
  row.className='life-line';
  const face=new Image();
  face.alt='';
  const path=expressionPath(speaker,expression);
  const paths=speaker==='Davi'?daviPortraitCandidates(profile(),{expression},availableArt):[path,portraits[speaker]];
  const load=i=>paths[i]?loadRuntimeImage(face,asset+paths[i],{onfailure:()=>load(i+1)}):face.remove();
  row.append(face);
  load(0);
  const copy=node(row,'div','');
  node(copy,'strong',speaker);
  node(copy,'p',text);
  return row;
 }
 function draw(){
  const state=getState(),family=current,s=stories[family],step=progress(state,family);
  controls.forEach((button,i)=>{
   const key=families[i];
   button.textContent=stories[key].label+(done(key)?' ✓':ready(key)?' · Pronto':'');
   button.setAttribute('aria-pressed',String(key===family));
  });
  panel.replaceChildren();
  node(panel,'h3',s.title+' · '+step+'/3');
  node(panel,'p',s.intro);
  if(!done(family)&&!lifeRequest(state,family)){
   node(panel,'strong',s.unlock);
   return;
  }
  const chain=node(panel,'div','');
  chain.className='life-chain';
  for(const item of rules.catalog[family]){
   const part=node(chain,'div','');
   part.append(visual(item));
   node(part,'span',item.name);
   if(item.level===step+2)part.setAttribute('aria-current','step');
  }
  for(const [index,lines] of s.chapters.slice(0,step).entries()){
   const chapter=node(panel,'section','');
   chapter.className='life-chapter';
   chapter.tabIndex=-1;
   node(chapter,'h4','Capítulo '+(index+1)+' · '+s.items[index+1]);
   for(const line of lines)showLine(chapter,line);
  }
  if(done(family)){
   node(panel,'strong','História concluída · '+lifeReward+' moedas recebidas');
   return;
  }
  const target=rules.catalog[family][step+1];
  const available=ready(family);
  const task=node(panel,'div','');
  task.className='life-task';
  task.append(visual(rules.generators[family]));
  node(task,'p',available?'Pronto para entregar · '+target.name:
   'Toque em '+s.generator+' na última coluna e combine pares até obter '+target.name+' (nível '+target.level+').');
  if(step===2)node(panel,'p','Ao concluir, você ganha '+lifeReward+' moedas. O gerador e os itens restantes desta história saem do tabuleiro e da bolsa.');
  const button=node(panel,'button',available?(step===2?'Concluir história':'Entregar e ler capítulo'):'Localizar gerador');
  button.className='primary';
  button.onclick=async()=>{
   if(saving)return;
   if(!available){
    update(false);
    dialog.close();
    const cell=by('board').children[s.cell];
    cell.focus();
    cell.scrollIntoView({block:'center'});
    return;
   }
   saving=true;
   button.disabled=true;
   const ok=await commit({type:'life',family,step});
   saving=false;
   if(!ok){dialog.close();return;}
   draw();
   const last=panel.querySelectorAll('.life-chapter')[step];
   last.scrollIntoView({block:'start'});
   last.focus();
  };
 }
 open.onclick=()=>{
  current=families.find(ready)??(lifeRequest(getState(),current)?current:families.find(f=>lifeRequest(getState(),f))??'pet');
  draw();
  dialog.showModal();
 };
 dialog.addEventListener('cancel',e=>{if(saving)e.preventDefault();});
 by('closeLife').onclick=()=>{if(!saving)dialog.close();};
 function update(blocked){
  open.disabled=blocked;
  const count=families.filter(ready).length;
  const request=lifeRequest(getState(),current);
  const status=request?stories[current].label+' · '+stories[current].items[request.step+1]:families.filter(done).length+'/4 histórias';
  open.textContent='Vida do Davi · '+(count?count+(count===1?' entrega pronta':' entregas prontas'):status);
  open.classList.toggle('life-ready',count>0);
  by('homePet').hidden=!done('pet');
 }
 return update;
}
