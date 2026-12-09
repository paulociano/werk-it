import {readProfile,writeProfile,updateProfile,defaults,looks,backdrops,daviPortrait} from '../core/avatar-profile.mjs';
export function installCloset({asset,storage,doc=document}){
 const by=id=>doc.getElementById(id),dialog=by('closetDialog'),preview=by('closetPreview'),img=by('closetPortrait'),status=by('closetStatus'),save=by('saveCloset');
 let loaded=readProfile(storage),current=loaded.profile,draft={...current};
 const warnings={future:'Perfil de versão futura preservado; edição indisponível.',invalid:'Perfil inválido; salve uma nova escolha para recuperá-lo.',unavailable:'Armazenamento indisponível. Nenhuma alteração foi gravada.'};
 function draw(){
  preview.dataset.backdrop=draft.backdrop;const path=asset+daviPortrait(draft);
  if(img.getAttribute('src')!==path){img.hidden=true;by('closetFallback').hidden=false;img.src=path;}
  for(const el of dialog.querySelectorAll('[data-look]'))el.setAttribute('aria-pressed',String(el.dataset.look===draft.look));
  for(const el of dialog.querySelectorAll('[data-backdrop]'))el.setAttribute('aria-pressed',String(el.dataset.backdrop===draft.backdrop));
  save.disabled=loaded.status==='future';
 }
 img.onload=()=>{img.hidden=false;by('closetFallback').hidden=true;};
 img.onerror=()=>{img.hidden=true;by('closetFallback').hidden=false;};
 for(const [id,data] of Object.entries(looks)){
  const b=doc.createElement('button');b.type='button';b.dataset.look=id;b.disabled=!data.available;
  const title=doc.createElement('strong'),desc=doc.createElement('small');title.textContent=data.label;desc.textContent=data.description;b.append(title,desc);
  b.onclick=()=>{const next=updateProfile(draft,{look:id});if(next){draft=next;draw();}};by('closetLooks').append(b);
 }
 for(const [id,data] of Object.entries(backdrops)){
  const b=doc.createElement('button');b.type='button';b.dataset.backdrop=id;b.textContent=data.label;b.onclick=()=>{draft=updateProfile(draft,{backdrop:id})??draft;draw();};by('closetBackdrops').append(b);
 }
 function open(){
  loaded=readProfile(storage);current=loaded.profile;draft={...current};
  status.textContent=warnings[loaded.status]??'Escolha o visual do retrato. Nada muda até salvar.';
  draw();dialog.showModal();
 }
 by('openCloset').onclick=()=>{by('menuDialog').close();open();};
 by('openClosetHome').onclick=()=>{by('homeDialog').close();open();};
 by('resetCloset').onclick=()=>{draft={...defaults};draw();status.textContent='Visual padrão na prévia. Salve para aplicar.';};
 save.onclick=()=>{
  const result=writeProfile(storage,draft);
  if(!result.ok){status.textContent=warnings[result.status]??'Não foi possível salvar.';return;}
  current={...draft};loaded={profile:current,status:'ok'};status.textContent='Visual salvo neste navegador!';
 };
 dialog.addEventListener('close',()=>{draft={...current};by('openMenu').focus({preventScroll:true});});
 return {profile:()=>current};
}
