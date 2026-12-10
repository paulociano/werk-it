import {loadRuntimeImage} from './runtime-image.mjs';
import {readProfile,writeProfile,updateProfile,defaults,looks,backdrops} from '../core/avatar-profile.mjs';
import {expressionLabels,closetExpressionOptions,closetPreviewCandidates} from './closet-expressions.mjs';
export function installCloset({asset,storage,doc=document}){
 const by=id=>doc.getElementById(id),dialog=by('closetDialog'),preview=by('closetPreview'),status=by('closetStatus'),save=by('saveCloset');
 let loaded=readProfile(storage),current=loaded.profile,draft={...current},expression='neutral',shownKey=null;
 const select=by('closetExpression'),note=by('closetExpressionNote');
 const warnings={future:'Perfil de versão futura preservado; edição indisponível.',invalid:'Perfil inválido; salve uma nova escolha para recuperá-lo.',unavailable:'Armazenamento indisponível. Nenhuma alteração foi gravada.'};
 function draw(){
  preview.dataset.backdrop=draft.backdrop;
  const options=closetExpressionOptions(draft);
  if(!options.includes(expression))expression='neutral';
  select.replaceChildren(...options.map(id=>{const o=doc.createElement('option');o.value=id;o.textContent=expressionLabels[id];return o;}));
  select.value=expression;select.disabled=options.length===1;
  note.textContent=options.length===1?'Expressões deste look aguardam revisão artística.':'A expressão é apenas uma prévia; não é salva.';
  const paths=closetPreviewCandidates(draft,expression),key=paths.join('|');
  if(shownKey!==key){
   shownKey=key;
   const previous=by('closetPortrait'),img=previous.cloneNode(false);
   img.removeAttribute('src');img.hidden=true;previous.replaceWith(img);by('closetFallback').hidden=false;
   let i=0;
   const active=()=>by('closetPortrait')===img;
   img.onload=()=>{if(active()){img.hidden=false;by('closetFallback').hidden=true;}};
   const onload=img.onload;
   const onfailure=()=>{
    if(!active())return;
    if(++i<paths.length)loadRuntimeImage(img,asset+paths[i],{onload,onfailure});
    else{img.hidden=true;by('closetFallback').hidden=false;}
   };
   if(paths.length)loadRuntimeImage(img,asset+paths[0],{onload,onfailure});
  }
  for(const el of dialog.querySelectorAll('[data-look]'))el.setAttribute('aria-pressed',String(el.dataset.look===draft.look));
  for(const el of dialog.querySelectorAll('[data-backdrop]'))el.setAttribute('aria-pressed',String(el.dataset.backdrop===draft.backdrop));
  save.disabled=loaded.status==='future';
 }
 select.onchange=()=>{expression=select.value;draw();};
 for(const [id,data] of Object.entries(looks)){
  const b=doc.createElement('button');b.type='button';b.dataset.look=id;b.disabled=!data.available;
  const title=doc.createElement('strong'),desc=doc.createElement('small');title.textContent=data.label;desc.textContent=data.description;b.append(title,desc);
  b.onclick=()=>{const next=updateProfile(draft,{look:id});if(next){draft=next;draw();}};by('closetLooks').append(b);
 }
 for(const [id,data] of Object.entries(backdrops)){
  const b=doc.createElement('button');b.type='button';b.dataset.backdrop=id;b.textContent=data.label;b.onclick=()=>{draft=updateProfile(draft,{backdrop:id})??draft;draw();};by('closetBackdrops').append(b);
 }
 function open(){
  loaded=readProfile(storage);current=loaded.profile;draft={...current};expression='neutral';shownKey=null;
  status.textContent=warnings[loaded.status]??'Escolha o visual do retrato. Nada muda até salvar.';
  draw();dialog.showModal();
 }
 by('openCloset').onclick=()=>{by('menuDialog').close();open();};
 by('openClosetHome').onclick=()=>{by('homeDialog').close();open();};
 by('resetCloset').onclick=()=>{draft={...defaults};expression='neutral';draw();status.textContent='Visual padrão na prévia. Salve para aplicar.';};
 save.onclick=()=>{
  const result=writeProfile(storage,draft);
  if(!result.ok){status.textContent=warnings[result.status]??'Não foi possível salvar.';return;}
  current={...draft};loaded={profile:current,status:'ok'};status.textContent='Visual salvo neste navegador!';
 };
 dialog.addEventListener('close',()=>{draft={...current};by('openMenu').focus({preventScroll:true});});
 return {profile:()=>current};
}
