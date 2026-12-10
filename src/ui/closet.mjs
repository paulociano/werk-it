import {loadRuntimeImage} from './runtime-image.mjs';
import {readProfile, writeProfile, updateProfile, defaults, looks, backdrops} from '../core/avatar-profile.mjs';
import {canUseBackdrop} from '../core/backdrops.mjs';
import {expressionLabels, closetExpressionOptions, closetPreviewCandidates} from './closet-expressions.mjs';

export function installCloset({asset, storage, getShop, purchase, doc = document}) {
 const by = id => doc.getElementById(id);
 const dialog = by('closetDialog');
 const preview = by('closetPreview');
 const select = by('closetExpression');
 const note = by('closetExpressionNote');
 const status = by('closetStatus');
 const save = by('saveCloset');
 const buy = by('buyBackdrop');
 const warnings = {
  future:'Este perfil é de uma versão mais recente.',
  invalid:'Salve uma nova escolha para recuperar o perfil.',
  unavailable:'O navegador está bloqueando o armazenamento do perfil.'
 };

 let loaded = readProfile(storage);
 let draft = {...loaded.profile};
 let expression = 'neutral';
 let shownKey = null;
 let buying = false;
 let returnTo = null;

 function currentProfile() {
  const profile = loaded.profile;
  return canUseBackdrop(profile.backdrop,getShop().owned) ?
   profile : {...profile, backdrop:defaults.backdrop};
 }

 function drawPortrait() {
  preview.dataset.backdrop = draft.backdrop;
  const options = closetExpressionOptions(draft);
  if (!options.includes(expression)) expression = 'neutral';
  select.replaceChildren(...options.map(id => {
   const option = doc.createElement('option');
   option.value = id;
   option.textContent = expressionLabels[id];
   return option;
  }));
  select.value = expression;
  select.disabled = options.length === 1;
  note.textContent = options.length === 1 ? 'Expressões deste look aguardam revisão artística.' : 'Expressão exclusiva da prévia.';

  const paths = closetPreviewCandidates(draft,expression);
  const key = paths.join('|');
  if (shownKey === key) return;
  shownKey = key;

  const previous = by('closetPortrait');
  const img = previous.cloneNode(false);
  img.removeAttribute('src');
  img.hidden = true;
  previous.replaceWith(img);
  const fallback = by('closetFallback');
  fallback.hidden = false;
  function tryPortrait(index) {
   if (!img.isConnected || index >= paths.length) return;
   loadRuntimeImage(img,asset + paths[index],{
    onload:() => {
     if (!img.isConnected) return;
     img.hidden = false;
     fallback.hidden = true;
    },
    onfailure:() => tryPortrait(index + 1)
   });
  }
  tryPortrait(0);
 }

 const lookButtons = new Map(Object.entries(looks).map(([id,data]) => {
  const button = doc.createElement('button');
  button.type = 'button';
  button.dataset.look = id;
  button.disabled = !data.available;
  const title = doc.createElement('strong');
  const description = doc.createElement('small');
  title.textContent = data.label;
  description.textContent = data.description;
  button.append(title,description);
  button.onclick = () => {
   draft = updateProfile(draft,{look:id}) ?? draft;
   draw();
  };
  by('closetLooks').append(button);
  return [id,button];
 }));

 const backdropButtons = new Map(Object.entries(backdrops).map(([id,data]) => {
  const button = doc.createElement('button');
  button.type = 'button';
  button.dataset.backdrop = id;
  const swatch = doc.createElement('span');
  swatch.className = 'backdrop-swatch';
  swatch.dataset.backdrop = id;
  swatch.setAttribute('aria-hidden','true');
  const label = doc.createElement('strong');
  label.textContent = data.label;
  const price = doc.createElement('small');
  button.append(swatch,label,price);
  button.onclick = () => {
   draft = updateProfile(draft,{backdrop:id}) ?? draft;
   status.textContent = '';
   draw();
  };
  by('closetBackdrops').append(button);
  return [id,{button,price}];
 }));

 function draw() {
  drawPortrait();
  const {owned,coins,available} = getShop();
  const isOwned = canUseBackdrop(draft.backdrop,owned);
  const cost = backdrops[draft.backdrop].price ?? 0;
  by('closetCoins').textContent = String(coins);
  for (const [id,button] of lookButtons) button.setAttribute('aria-pressed',String(id === draft.look));
  for (const [id,{button,price}] of backdropButtons) {
   const details = backdrops[id];
   const nextPrice = details.price ? (canUseBackdrop(id,owned) ? 'Comprado' : details.price + ' moedas') : '';
   if (price.textContent !== nextPrice) price.textContent = nextPrice;
   price.hidden = !nextPrice;
   button.setAttribute('aria-pressed',String(id === draft.backdrop));
  }
  buy.hidden = isOwned;
  buy.textContent = buying ? 'Comprando…' : 'Comprar por ' + cost + ' moedas';
  buy.disabled = buying || !available || ['future','unavailable'].includes(loaded.status) || coins < cost;
  save.hidden = !isOwned;
  save.disabled = buying || loaded.status === 'future';
  by('closetPurchaseNote').textContent = !isOwned && available && coins < cost ? 'Faltam ' + (cost - coins) + ' moedas.' : '';
 }

 select.onchange = () => {
  expression = select.value;
  drawPortrait();
 };

 function open(origin) {
  loaded = readProfile(storage);
  draft = {...currentProfile()};
  expression = 'neutral';
  returnTo = origin;
  status.textContent = warnings[loaded.status] ?? '';
  draw();
  dialog.showModal();
 }

 by('openCloset').onclick = () => {
  by('menuDialog').close();
  open(by('openMenu'));
 };
 by('openClosetHome').onclick = () => {
  by('homeDialog').close();
  open(by('openHome').getClientRects().length > 0 ? by('openHome') : by('openHome2'));
 };
 by('resetCloset').onclick = () => {
  draft = {...defaults};
  expression = 'neutral';
  status.textContent = 'Visual padrão na prévia. Salve para aplicar.';
  draw();
 };

 buy.onclick = async () => {
  if (buy.disabled || buy.hidden) return;
  const id = draft.backdrop;
  buying = true;
  status.textContent = '';
  draw();
  try {
   const ok = await purchase(id);
   if (dialog.open) status.textContent = ok ?
    backdrops[id].label + ' comprado. Salve o visual para usar o fundo.' :
    'A compra não foi concluída. Confira o estado da partida em Bastidores.';
  } finally {
   buying = false;
   if (dialog.open) {
    draw();
    if (draft.backdrop === id && !save.hidden) save.focus();
   }
  }
 };

 save.onclick = () => {
  if (save.disabled || save.hidden || !canUseBackdrop(draft.backdrop,getShop().owned)) return;
  const result = writeProfile(storage,draft);
  if (!result.ok) {
   status.textContent = warnings[result.status] ?? 'Não foi possível salvar o visual.';
   return;
  }
  loaded = {profile:{...draft},status:'ok'};
  status.textContent = 'Visual salvo neste navegador.';
 };
 dialog.addEventListener('close', () => returnTo?.focus({preventScroll:true}));
 return {profile:currentProfile};
}
