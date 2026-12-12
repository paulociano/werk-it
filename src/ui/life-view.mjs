import {stories,needsIntro,progress,lifeRequest,lifeReward,lifeGoal} from '../core/life.mjs';
import {availableArt,expressionPath,portraits} from './e01-story.mjs';
import {daviPortraitCandidates} from '../core/avatar-profile.mjs';
import {loadRuntimeImage} from './runtime-image.mjs';

export function installLife({playLife,playOutcome,rules,getState,commit,visual,asset,profile,trackLife=()=>{},getTracking=()=>null}){
 const by=id=>document.getElementById(id);
 const dialog=by('lifeDialog'),open=by('openLife'),panel=by('lifePanel');
 const families=Object.keys(stories);
 let current='pet',saving=false;
 const ready=family=>!needsIntro(getState(),family)&&!!rules.matches(getState(),lifeRequest(getState(),family));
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
 function goalCopy(goal){
  if(goal.ready)return 'Pronto para entregar';
  if(!goal.remaining)return 'Combine as peças disponíveis';
  const uses=goal.remaining===1?'1 toque':goal.remaining+' toques';
  return uses+' · '+(goal.energy?goal.energy+' de energia':'grátis');
 }
 function showBatch(entries,delivered){
  const box=node(panel,'section','');
  box.className='life-batch';
  const title=node(box,'h3',entries.length+(delivered?' entregas feitas':' entregas prontas'));
  const finals=entries.filter(({family,step})=>step+1===stories[family].chapters.length);
  for(const {family,step} of entries){
   const story=stories[family],item=rules.catalog[family][step+1];
   const row=node(box,'div','');
   row.className='life-batch-item';
   row.append(visual(item));
   node(row,'strong',story.label+' · '+item.name);
   if(step+1===story.chapters.length)node(row,'small','+'+lifeReward+' moedas');
   if(delivered)for(const line of story.chapters[step])showLine(box,line);
  }
  if(finals.length){
   const reward=finals.length*lifeReward;
   node(box,'p',delivered?reward+' moedas recebidas.':
    'Você ganha '+reward+' moedas. Os geradores e as peças restantes de '+finals.map(e=>stories[e.family].label).join(', ')+' saem do tabuleiro e da bolsa.');
  }
  if(delivered){
   const back=node(box,'button','Voltar às histórias');
   back.onclick=()=>{draw();controls[families.indexOf(current)].focus();};
   title.tabIndex=-1;
   title.focus();
   title.scrollIntoView({block:'start'});
   return;
  }
  const all=node(box,'button','Entregar as '+entries.length+' e ler capítulos');
  all.className='primary';
  all.onclick=async()=>{
   if(saving)return;
   saving=true;
   all.disabled=true;
   const ok=await commit({type:'lifeBatch',entries});
   saving=false;
   if(!ok){dialog.close();return;}
   if(playOutcome){dialog.close();playOutcome(entries);return;}
   draw(entries);
  };
 }
 function draw(receipt){
  const state=getState(),family=current,s=stories[family],step=progress(state,family);
  controls.forEach((button,i)=>{
   const key=families[i];
   button.textContent=stories[key].label+(done(key)?' ✓':ready(key)?' · Pronto':'');
   button.setAttribute('aria-pressed',String(!receipt&&key===family));
  });
  panel.replaceChildren();
  if(receipt){showBatch(receipt,true);return;}
  const entries=families.filter(ready).map(family=>({family,step:progress(state,family)}));
  if(entries.length>1)showBatch(entries,false);
  node(panel,'h3',s.title+' · '+step+'/3');
  node(panel,'p',s.intro);
  if(!done(family)&&!lifeRequest(state,family)){
   node(panel,'strong',s.unlock);
   return;
  }
  const pending=needsIntro(state,family);
  function sceneButton(parent,index,replay){
   const button=node(parent,'button',(replay?'Rever cena ':'Ver cena ')+(index+1)+(replay?'':' e começar'));
   if(!replay)button.className='primary';
   button.onclick=()=>{if(!saving)playLife(family,index,button,replay);};
  }
  const chain=node(panel,'div','');
  chain.hidden=pending;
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
   sceneButton(chapter,index,true);
   for(const line of lines)showLine(chapter,line);
  }
  if(done(family)){
   node(panel,'strong','História concluída · '+lifeReward+' moedas recebidas');
   return;
  }
  sceneButton(panel,step,!pending);
  if(pending)return;
  const goal=lifeGoal(state,family);
  const {target,ready:available}=goal;
  const task=node(panel,'div','');
  task.className='life-task';
  task.append(visual(rules.generators[family]));
  const info=node(task,'div','');
  node(info,'strong',target.name+' · Nível '+target.level);
  node(info,'p',goalCopy(goal));
  if(!available&&goal.remaining)node(info,'small',s.generator+(s.cell>=rules.boardSize-rules.columns?' · Última linha':' · Última coluna'));
  const meter=node(info,'progress','');
  meter.max=goal.total;
  meter.value=goal.total-goal.remaining;
  meter.setAttribute('aria-label','Peças reunidas para '+target.name);
  if(step===2)node(panel,'p','Ao concluir, você ganha '+lifeReward+' moedas. O gerador e os itens restantes desta história saem do tabuleiro e da bolsa.');
  const button=node(panel,'button',available?(step===2?'Concluir história':'Entregar e ler capítulo'):'Acompanhar no tabuleiro');
  button.className='primary';
  button.onclick=async()=>{
   if(saving)return;
   if(!available){
    dialog.close();
    const cell=trackLife(family)??by('board').children[s.cell];
    cell.focus();
    cell.scrollIntoView({block:'center'});
    return;
   }
   saving=true;
   button.disabled=true;
   const ok=await commit({type:'life',family,step});
   saving=false;
   if(!ok){dialog.close();return;}
   if(playOutcome){dialog.close();playOutcome([{family,step}]);return;}
   draw();
   const last=panel.querySelectorAll('.life-chapter')[step];
   last.scrollIntoView({block:'start'});
   last.focus();
  };
 }
 open.onclick=()=>{
  current=getTracking()??families.find(ready)??(lifeRequest(getState(),current)?current:families.find(f=>lifeRequest(getState(),f))??'pet');
  draw();
  dialog.showModal();
 };
 dialog.addEventListener('cancel',e=>{if(saving)e.preventDefault();});
 by('closeLife').onclick=()=>{if(!saving)dialog.close();};
 function update(blocked){
  open.disabled=blocked;
  const tracked=getTracking();
  const goal=lifeGoal(getState(),tracked);
  const stop=by('untrackLife');
  stop.hidden=!goal;
  stop.disabled=blocked;
  const count=families.filter(ready).length;
  const request=lifeRequest(getState(),current);
  const status=request?stories[current].label+' · '+(needsIntro(getState(),current)?'Ver cena':stories[current].items[request.step+1]):families.filter(done).length+'/'+families.length+' histórias';
  open.textContent='Vida do Davi · '+(count?count+(count===1?' entrega pronta':' entregas prontas'):status);
  if(goal){
   open.replaceChildren(visual(goal.target));
   const copy=node(open,'span','');
   node(copy,'strong',stories[tracked].label+' · '+goal.target.name);
   const detail=goalCopy(goal)+(count>1?' · '+count+' entregas prontas':'');
   node(copy,'small',detail);
   open.setAttribute('aria-label','Vida do Davi · '+copy.children[0].textContent+' · '+detail);
  }else open.setAttribute('aria-label',open.textContent);
  open.classList.toggle('life-ready',count>0);
  by('homePet').hidden=!done('pet');
 }
 return update;
}
