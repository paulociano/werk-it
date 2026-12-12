import {orderTargets} from '../src/ui/order-targets.mjs';
import {mergePartners} from '../src/ui/quick-merge.mjs';
import {installLife} from '../src/ui/life-view.mjs';
import {readingTime,sceneClock} from '../src/ui/scene-timing.mjs';
import {lifeScene,lifeOutcome} from '../src/ui/life-scenes.mjs';
import {lifeRequest,needsIntro} from '../src/core/life.mjs';
import {renderQueue} from '../src/ui/order-queue.mjs';
import {audioPrefs, musicPrefs, playCue, setAudio, setLocationMusic, setMusic, syncAudioVisibility, unlockAudio} from '../src/ui/game-audio.mjs';
import {installPhone} from '../src/ui/bateu-phone.mjs';
import {tile,trophy,renderAlbum,renderCollections} from '../src/ui/collections.mjs';
import {milestones, newMilestone, latestMilestone} from '../src/ui/achievements.mjs';
import {effectFor, playEffect, animateLine} from '../src/ui/game-fx.mjs';
import {installDrag} from '../src/ui/drag.mjs';
import {createBoardView, familyCode, familyName} from '../src/ui/board-view.mjs?v=0.36';
import {installActivities} from '../src/ui/activities-view.mjs';
import {renderJourney} from '../src/ui/journey-view.mjs';
import {gate as bateuGate} from '../src/core/bateu.mjs';
import {loadRuntimeImage} from '../src/ui/runtime-image.mjs';
import {rules as r} from '../src/core/campaign.mjs';
import {episodes, seasonArt} from '../src/core/season-one.mjs';
import {recoverEnergy, energyCountdown} from '../src/core/energy.mjs';
import {festival,partners} from '../src/core/festival.mjs';
import {festivalArt,renderFestival} from '../src/ui/festival-view.mjs';
import {encore} from '../src/core/encore.mjs';
import {selectionHint} from '../src/ui/selection-hint.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {activities} from '../src/core/activities.mjs';
import {installCloset} from '../src/ui/closet.mjs';
import {castFor,createCast} from '../src/ui/scene-cast.mjs';
import {openStore, inspect, encode, decode} from '../src/core/campaign-save.mjs';
import {apartment, apartmentAssets} from '../src/ui/e01-story.mjs';
import {sceneSequence} from '../src/ui/scene-sequence.mjs';
import {createSceneVisual} from '../src/ui/scene-visual.mjs';
import {createSceneBookmark} from '../src/ui/scene-bookmark.mjs';

const by = id => document.getElementById(id);
const asset = '../public/assets/';
const stage = document.querySelector('.stage');
const tray = document.querySelector('.order-tray');
const sceneCast = createCast(by('sceneCast'),asset);
const sceneVisual = createSceneVisual({frame:by('sceneVisual'),compare:by('compareScene'),asset});
const sceneBookmark = createSceneBookmark({
 getItem:key => sessionStorage.getItem(key),
 setItem:(key,value) => sessionStorage.setItem(key,value),
 removeItem:key => sessionStorage.removeItem(key)
});
const board = createBoardView(by('board'), r.boardSize, r, visual, chooseBoard);
const bag = createBoardView(by('inventory'), 8, r, visual, chooseBag);
const closet = installCloset({
 asset,
 storage:{
  getItem:key => localStorage.getItem(key),
  setItem:(key,value) => localStorage.setItem(key,value)
 },
 getShop:() => ({owned:state.ownedBackdrops ?? [],coins:state.coins,available:readReady && !busy && !blocked}),
 purchase:id => apply({type:'buyBackdrop',id})
});
const orderTitles = [
 'A caixa da desgraça', 'Café, pelo amor', 'Operação passa pano', 'Cafeína e decisões ruins',
 'Receber visita sem vergonha', 'Boca de fofoca', 'Costura de emergência', 'Maquiagem e café',
 'Figurino sem manchas', 'A grande montação'
];
let tracking=null;
function trackLife(family){
 tracking=family;
 renderLife(blocked||busy);
 select(null);
 return highlighted[0];
}
const renderLife=installLife({playLife,playOutcome,rules:r,getState:()=>state,commit:apply,visual,asset,
 profile:()=>closet.profile(),trackLife,getTracking:()=>tracking});
const episodeForScene = scene => Number(scene.id.slice(4,6));
const episodeRanges = episodes.map(episode => {
 const lastScene = r.scenes.find(scene => scene.id === episode.until);
 return r.orders.findIndex(order => order.id === lastScene.after) + 1;
});

let state = r.initial();
let selected = null;
let store = null;
let record = null;
let recovery = null;
let busy = true;
let blocked = true;
let readReady = false;
let hintsPreference = null;
try {
 const saved = localStorage.getItem('werk-it.hints');
 if (saved === 'true' || saved === 'false') hintsPreference = saved === 'true';
} catch { /* Session-only in private browsing. */ }
let highlighted = [];
let renderedApartment = null;
let renderedStory = '';
let renderedDiscoveries = '';
let renderedOrder = null;
let sceneSteps = [];
let sceneIndex = 0;
let reopeningCuePlayed = false;
let trackScene = false;
let pausedScene = false;
let shown = null;
let dialogueOrigin = null;
let pendingAchievement = null;
let achievementOrigin = null;
let feedbackTimer = null;

function text(id, value) {
 const el = by(id);
 const next = String(value);
 if (el.textContent !== next) el.textContent = next;
}

function visual(def) {
 const preview = () => {
  const span = document.createElement('span');
  span.className = 'item-preview';
  span.dataset.family = def.family ?? '';
  span.dataset.level = def.level ?? '';
  span.textContent = def.level && def.preview ? familyCode(def.family) : def.name;
  span.setAttribute('aria-hidden','true');
  return span;
 };
 if ((def.preview && !seasonArt.has(def.sprite)) || def.placeholder) return preview();
 const img = document.createElement('img');
 img.alt = '';
 img.draggable = false;
 img.loading = 'lazy';
 img.decoding = 'async';
 loadRuntimeImage(img, asset + def.sprite, {onfailure:() => img.replaceWith(preview())});
 return img;
}

function renderHint() {
 for (const el of highlighted) el.classList.remove('hint-target');
 const enabled = tracking!==null || (hintsPreference ?? !state.unlockedScenes.includes('s01e01.s03'));
 const toggle = by('toggleHint');
 toggle.disabled = blocked;
 toggle.setAttribute('aria-pressed', String(enabled));
 by('hintCopy').hidden = !enabled || blocked;
 if (!enabled || blocked) {
  text('hintCopy','');
  highlighted = [];
  return;
 }
 const hint = selectionHint(state,selected,r) ?? nextHint(state,r,{includeEncore:true,tracking});
 text('hintCopy',hint.message);
 highlighted = hint.targets.map(target => target.zone === 'control' ? by(target.id) : by(target.zone)?.children[target.index]).filter(Boolean);
 for (const el of highlighted) el.classList.add('hint-target');
}

function announceFeedback(message, {show=false, persistent=false} = {}) {
 const el = by('feedback');
 clearTimeout(feedbackTimer);
 text('feedback',message);
 el.classList.toggle('toast-visible',show);
 el.classList.toggle('blocked-warning',persistent);
 if (show && !persistent) feedbackTimer = setTimeout(() => el.classList.remove('toast-visible'),3800);
}

function renderApartment() {
 const data = apartment(state);
 const key = data.steps.map(step => step.done).join('/');
 if (renderedApartment === key) return;
 renderedApartment = key;
 text('apartmentTitle',data.title);
 text('apartmentDescription',data.description);
 text('apartmentNext', data.invited ? 'Você já pode visitar o Último Salto.' :
  data.id === 'A1' ? 'Próximo objetivo: receber o convite para a boate.' : 'Objetivo: desbloquear a primeira faxina.');
 by('apartmentSteps').replaceChildren(...data.steps.map(step => {
  const li = document.createElement('li');
  li.textContent = (step.done ? '✓ ' : '○ ') + step.title;
  li.classList.toggle('done',step.done);
  return li;
 }));
 const img = by('apartmentImage');
 if (img.dataset.state === data.id) return;
 img.dataset.state = data.id;
 img.hidden = false;
 img.alt = data.id === 'A0' ? 'Apartamento de Davi durante a mudança' : 'Apartamento de Davi arrumado';
 loadRuntimeImage(img, asset + apartmentAssets[data.id], {onfailure:() => {
  if (data.id === 'A1') {
   img.alt = 'Apartamento de Davi durante a mudança';
   loadRuntimeImage(img, asset + apartmentAssets.A0, {onfailure:() => {img.hidden = true;}});
  } else img.hidden = true;
 }});
}

function renderStage() {
 const active = episodes.findIndex(e => !state.unlockedScenes.includes(e.until));
 const finished = active === -1;
 const index = finished ? episodes.length - 1 : active;
 const episode = episodes[index];
 const number = String(episode.number).padStart(2,'0');
 const previousEnd = episodeRanges[index - 1] ?? 0;
 const count = Math.min(state.completed.length, episodeRanges[index]) - previousEnd;
 text('chapterLabel',finished ? 'TEMPORADA 01 CONCLUÍDA' : 'EPISÓDIO ' + number + ' / 10');
 text('chapterTitle',episode.title);
 text('progress',finished ? 'Todos os ' + r.orders.length + ' pedidos entregues' :
  count + '/' + (episodeRanges[index] - previousEnd) + ' pedidos do episódio');
 by('clubStatus').hidden = false;
 text('clubStatus', finished ? 'O Último Salto reabriu.' : episode.objective);
 stage.classList.toggle('club',episode.number > 1);
 stage.dataset.location = episode.number === 2
  ? (state.unlockedScenes.includes('s01e02.caio') ? 'club-dressing' :
   state.unlockedScenes.includes('s01e02.fashion') ? 'club-stage' : 'club-entry')
  : episode.location;
 const f=state.festival;
 const current=f?.active ? festival[f.count] : null;
 by('chapterMeter').max=current ? festival.length : episodeRanges[index]-previousEnd;
 by('chapterMeter').value=current ? f.count : count;
 by('openFestival').hidden=!finished;
 by('openFestival').disabled=blocked;
 if (finished) text('openFestival',!f?'Jogar temporada 02 · Festival da Orla':
  f.count===festival.length?'Temporada 02 concluída · Rever festival':
  (current?'Roteiro e pausa':'Retomar festival')+' · '+f.count+'/'+festival.length);
 stage.classList.toggle('festival',Boolean(current));
 if (current) {
  text('chapterLabel','TEMPORADA 02 · EPISÓDIO '+(f.count+1)+' / '+festival.length);
  text('chapterTitle',current.title);
  text('progress','Festival da Orla · Direção com '+partners[f.partner]);
  text('clubStatus',current.intro);
  stage.style.setProperty('--festival-art','url("'+festivalArt(current)+'")');
 } else stage.style.removeProperty('--festival-art');
 setLocationMusic(stage.dataset.location);
}

let locatedCell,locateTimer;
function clearLocated(){
 clearTimeout(locateTimer);
 locatedCell?.classList.remove('located');
 locatedCell=null;
}
function locateOrderItem(target,def){
 if(busy||blocked)return;
 const cell=by(target.zone).children[target.index];
 if(!cell)return;
 clearLocated();
 locatedCell=cell;
 cell.classList.add('located');
 cell.focus({preventScroll:true});
 cell.scrollIntoView({block:'nearest',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 const where=target.zone==='inventory'?'na bolsa':'na mesa';
 const message=target.ready?def.name+' está '+where+'.':def.name+' · Nível '+def.level+' · Use '+r.generators[def.family].name+'.';
 announceFeedback(message,{show:true});
 locateTimer=setTimeout(clearLocated,3400);
}

function renderOrder() {
 const scene = r.pendingScene(state);
 const order = r.currentRequest(state);
 const waiting=r.scenes.filter(c=>state.completed.includes(c.after)&&!state.unlockedScenes.includes(c.id)).length;
 text('ticketLabel',waiting>1?waiting+' CENAS LIBERADAS':order?.festival ? 'FESTIVAL · '+(state.festival.count+1)+' / '+festival.length : order?.optional ? 'BIS OPCIONAL · ' + ((state.encoreCount ?? 0) + 1) + '/' + encore.length : 'O BABADO DA VEZ');
 by('reviewFinal').hidden = !order?.optional;
 const bis=by('bisArt');
 bis.hidden=!order?.optional;
 if (order?.optional) tile(bis,'postseason_orders',state.encoreCount??0);
 const list = by('orderVisual');
 const deliver = by('deliver');
 renderQueue(by('orderQueue'),state,r,orderTitles,blocked||busy,async action=>{
  if(await apply(action) && !document.querySelector('dialog[open]'))returnFocus(by('deliver'));
 });
 const achievement = !scene && !order && latestMilestone(state);
 text('orderTitle', scene?.title ?? (order ? order.title ?? orderTitles[state.completed.length] : 'A casa está aberta!'));
 if (order !== renderedOrder) {
  renderedOrder = order;
  const rows = (order?.requirements ?? []).map(requirement => {
   const def = r.catalog[requirement.family][requirement.level - 1];
   const row = document.createElement('button');
   row.className = 'req';
   row.type='button';
   const label = document.createElement('span');
   label.className = 'req-name';
   label.textContent = def.name;
   row.append(visual(def),label);
   return row;
  });
  list.replaceChildren(...rows);
  list.parentElement.hidden = !order;
 }
 if (order) {
  const targets=orderTargets(state,order.requirements,r.generators);
  const readyCount=targets.filter(t=>t.ready).length;
  targets.forEach((target,index)=>{
   const {family,level}=order.requirements[index];
   const def=r.catalog[family][level-1];
   const row=list.children[index];
   const action=target.ready?'Localizar '+(target.zone==='board'?'na mesa':'na bolsa'):'Mostrar gerador';
   row.classList.toggle('req-ready',target.ready);
   row.disabled=blocked;
   row.title=def.name+' · Nível '+level+' · '+action;
   row.setAttribute('aria-label',row.title);
   row.onclick=()=>locateOrderItem(target,def);
  });
  if (order.requirements.length>1) text('ticketLabel',by('ticketLabel').textContent+' · '+readyCount+'/'+order.requirements.length+' itens');
 }
 let detail = 'Reveja cenas, jogue atividades ou continue descobrindo itens.';
 if (scene) detail = scene.cost + (scene.cost === 1 ? ' estrela para abrir a cena' : ' estrelas para abrir a cena');
 if (order) detail = '+' + order.stars + ' ★ · +' + order.coins + ' moedas · +' + order.xp + ' XP';
 if (order?.optional) detail = 'Último Salto · +' + order.coins + ' moedas';
 if (order?.festival) detail = 'Festival da Orla · +' + order.coins + ' moedas';
 if (!order && state.encoreCount === encore.length) detail = 'Bis completo! A equipe do Último Salto agradece.';
 text('orderDetail',detail);
 text('deliver', scene ? 'Ver o babado' : order ? 'Entregar!' : achievement ? 'Ver conquista' : 'Concluído');
 deliver.disabled = blocked || (scene ? state.stars < scene.cost : order ? !r.matches(state,order) : !achievement);
 deliver.setAttribute('aria-disabled',String(deliver.disabled || busy));
 tray.classList.toggle('ready',Boolean(scene || order) && !deliver.disabled);
}

function renderCollection() {
 const key = state.discovered.join('/');
 if (key === renderedDiscoveries) return;
 renderedDiscoveries = key;
 by('discoveries').replaceChildren(...Object.values(r.catalog).flat().map(def => {
  const entry = document.createElement('div');
  entry.className = 'discovery';
  if (state.discovered.includes(def.id)) {
   const label = document.createElement('span');
   label.textContent = def.name;
   entry.append(visual(def),label);
  } else {
   entry.classList.add('unknown');
   entry.textContent = familyName(def.family) + ' L' + def.level + ' · ?';
  }
  return entry;
 }));
}

function renderStory() {
 const key = state.unlockedScenes.join('/');
 if (key === renderedStory) return;
 renderedStory = key;
 by('story').replaceChildren(...episodes.flatMap(episode => {
  const scenes = r.scenes.filter(scene => episodeForScene(scene) === episode.number && state.unlockedScenes.includes(scene.id));
  if (!scenes.length) return [];
  const section = document.createElement('section');
  const heading = document.createElement('h3');
  heading.textContent = episode.number + '. ' + episode.title;
  section.append(heading);
  for (const scene of scenes) {
   const button = document.createElement('button');
   button.type = 'button';
   button.textContent = scene.title + ' · Rever';
   button.onclick = () => {
    by('storyDialog').close();
    showScene(scene,by('openMenu'));
   };
   section.append(button);
  }
  return [section];
 }));
 if (!by('story').children.length) {
  const p = document.createElement('p');
  p.textContent = 'Entregue o primeiro pedido para abrir a história.';
  by('story').append(p);
 }
}

function selectedPairs(){
 return selected?.zone==='board'?mergePartners(state,selected.i,r):[];
}
by('quickMerge').onclick=async()=>{
 const [from]=selectedPairs();
 if(from===undefined||busy||blocked)return;
 const to=selected.i;
 if(await apply({type:'move',from,to})){
  if(mergePartners(state,to,r).length)select({zone:'board',i:to});
  by('board').children[to].focus({preventScroll:true});
 }
};
function renderSelectionActions() {
 const pairs=selectedPairs();
 by('quickMerge').hidden=!pairs.length;
 by('untrackLife').hidden=!!pairs.length||!tracking;
 by('menuLife').disabled=blocked||busy;
 for(const cell of by('board').querySelectorAll('.pair-ready'))cell.classList.remove('pair-ready');
 for(const i of pairs)by('board').children[i].classList.add('pair-ready');
 if(pairs.length){
  const item=state.board[selected.i];
  text('quickMerge','Combinar → '+r.catalog[item.family][item.level].name);
 }
 by('store').disabled = blocked || selected?.zone !== 'board' || !state.inventory.includes(null);
 by('discard').disabled = blocked || selected?.zone !== 'board';
}

function renderEnergy(now) {
 text('energy',state.energy);
 text('energyTimer',blocked ? '' : energyCountdown(state,now));
 const disabled = blocked || state.energy !== 0;
 if (by('rest').disabled !== disabled) by('rest').disabled = disabled;
}

function syncEnergy(now = Date.now()) {
 if (blocked || busy) return;
 const previous = state;
 state = recoverEnergy(state,now);
 if (state !== previous) renderHint();
 renderEnergy(now);
}

function render() {
 renderApartment();
 renderStage();
 board.render(state.board,selected,blocked,state);
 bag.render(state.inventory,selected,blocked);
 const freeSlots = state.inventory.filter(value=>value===null).length;
 text('bagSpace',freeSlots ? freeSlots + (freeSlots===1 ? ' livre' : ' livres') : 'Cheia');
 const now = Date.now();
 if (!blocked) state = recoverEnergy(state,now);
 renderEnergy(now);
 for (const resource of ['coins','stars','xp']) text(resource,state[resource]);
 if(!lifeRequest(state,tracking)||needsIntro(state,tracking))tracking=null;
 renderLife(blocked||busy);
 renderSelectionActions();
 const hasPhone = state.unlockedScenes.includes('s01e02.caio');
 by('openPhone').disabled = blocked || !hasPhone;
 by('phoneUnlock').hidden = hasPhone;
 by('openPhone').title = hasPhone ? 'Abrir Bateu!' : 'Libera após conhecer Caio';
 by('openJourney').disabled = blocked || busy;
 by('reset').disabled = busy || !readReady;
 by('exportSave').disabled = busy || !readReady;
 by('importSave').disabled = busy || !readReady;
 by('restoreSave').hidden = !recovery;
 by('restoreSave').disabled = busy;
 if (blocked && !busy) {
  announceFeedback('Partida bloqueada. Abra Bastidores para verificar o save.',{show:true,persistent:true});
 } else if (!blocked && by('feedback').classList.contains('blocked-warning')) {
  announceFeedback('');
 }
 renderOrder();
 renderSceneResume();
 renderHint();
}

function select(next) {
 selected = next;
 board.select(next);
 bag.select(next);
 renderHint();
 renderSelectionActions();
}

function chooseBoard(index) {
 if (busy || blocked) return;
 const cell = state.board[index];
 if (cell?.kind === 'generator') {
  if(needsIntro(state,cell.family)){
   playLife(cell.family,lifeRequest(state,cell.family).step,by('board').children[index]);
   return;
  }
  apply({type:'spawn',family:cell.family});
 } else if (cell?.kind === 'locked') {
  const generator=Object.values(r.generators).find(g=>g.cell===index);
  const gate=r.scenes.find(scene=>scene.id===generator?.after);
  announceFeedback(generator.name+' · '+(gate?'Libera após “'+gate.title+'”.':'Libera em outro capítulo.'),{show:true});
 } else if (selected?.zone === 'inventory') {
  apply({type:'retrieve',slot:selected.i,to:index});
 } else if (selected?.zone === 'board') {
  if (selected.i === index) select(null);
  else apply({type:'move',from:selected.i,to:index});
 } else if (cell?.kind === 'item') {
  select({zone:'board',i:index});
  const def = r.def(cell);
  announceFeedback(def.name + ' · ' + def.description,{show:true});
 }
}

function chooseBag(index) {
 if (busy || blocked) return;
 const item = state.inventory[index];
 if (item?.kind === 'item') select(selected?.zone === 'inventory' && selected.i === index ? null : {zone:'inventory',i:index});
 else if (selected?.zone === 'board') apply({type:'store',from:selected.i,slot:index});
}

async function persist(next,{replaceCampaign=false}={}) {
 if (!store || busy || !readReady) return false;
 busy = true;
 by('deliver').setAttribute('aria-disabled','true');
 by('orderQueue').querySelector('button').disabled=true;
 by('board').setAttribute('aria-busy','true');
 try {
  if (replaceCampaign) next = recoverEnergy(next,Date.now());
  record = await store.write(record,next);
  clearLocated();
  state = next;
  if (replaceCampaign) {sceneBookmark.clear();tracking=null;}
  selected = null;
  blocked = false;
  recovery = null;
  text('saveStatus','Partida salva neste navegador.');
  return true;
 } catch (error) {
  blocked = true;
  text('saveStatus','Gravação falhou: ' + error.message + ' Recarregue antes de continuar.');
  return false;
 } finally {
  busy = false;
  by('board').removeAttribute('aria-busy');
  render();
 }
}

async function apply(action) {
 if (busy || blocked) return false;
 const now = Date.now();
 syncEnergy(now);
 const before = state;
 const result = r.transition(before,action);
 if (!result.ok) {
  announceFeedback(result.message,{show:true});
  playCue('invalid');
  return false;
 }
 if (!await persist(recoverEnergy(result.state,now))) return false;
 const delivery = ['ENTREGOU TUDO!', 'Serviu, brilhou e ainda faturou.', 'Pedido quitado. O boleto que lute.'];
 const festivalDelivery = action.type==='deliver' && before.festival?.active;
 const batch=action.type==='deliver' && action.ids?.length>1;
 const message = batch ? result.message+' +'+(state.coins-before.coins)+' moedas'+
  (state.stars>before.stars?' · +'+(state.stars-before.stars)+' ★ · +'+(state.xp-before.xp)+' XP':'') :
  festivalDelivery ? 'Festival · +'+(state.coins-before.coins)+' moedas' :
  action.type === 'deliver' && state.encoreCount ?
  'Bis entregue! ' + state.encoreCount + '/' + encore.length + ' · +' + (state.coins-before.coins) + ' moedas' :
  action.type === 'deliver' ? delivery[state.completed.length % delivery.length] :
  action.type === 'spawn' ? r.generators[action.family].name + ' gerou ' + r.catalog[action.family][0].name + '.' : result.message;
 announceFeedback(message,{show:!['spawn','move','scene','activity','buyBackdrop'].includes(action.type)});
 if (['buyBackdrop','life','lifeBatch'].includes(action.type)) playCue('reward');
 else playEffect(effectFor(before,state,action));
 const milestone = newMilestone(before,state,action);
 if (milestone) pendingAchievement = milestone;
 if (festivalDelivery) showFestival(state.festival.count-before.festival.count);
 else if(action.type==='deliver')await playPending();
 return true;
}

function renderLine(line) {
 text('sceneSpeaker',line.speaker);
 text('sceneText',line.text);
 const fallback = by('portraitFallback');
 fallback.textContent = line.speaker.slice(0,1);
 if (line.speaker === 'Davi') fallback.parentElement.dataset.backdrop = closet.profile().backdrop;
 else delete fallback.parentElement.dataset.backdrop;
 animateLine();
}

async function playPending(){
 const scene=r.pendingScene(state);
 if(!scene||busy||blocked||state.stars<scene.cost||document.querySelector('dialog[open]'))return false;
 if(!await apply({type:'scene',id:scene.id}))return false;
 showScene(scene,by('deliver'),{track:true});
 return true;
}
const clock=sceneClock(()=>{
 if(by('sceneDialog').open&&!document.hidden&&automatic)by('closeScene').click();
});
let automatic=true;
try{automatic=localStorage.getItem('werk-it.auto')!=='off';}catch{}
function pace(){
 clock.stop();
 const bar=by('sceneTime');
 bar.getAnimations?.().forEach(a=>a.cancel());
 bar.hidden=!automatic;
 by('autoSetting').checked=automatic;
 by('autoScene').setAttribute('aria-pressed',String(automatic));
 text('autoScene',automatic?'Auto Ⅱ':'Auto ▶');
 by('autoScene').setAttribute('aria-label',automatic?'Pausar avanço automático':'Ativar avanço automático');
 if(!automatic||document.hidden||!by('sceneDialog').open)return;
 const delay=readingTime(sceneSteps[sceneIndex],sceneIndex===sceneSteps.length-1);
 clock.start(delay);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  bar.animate?.([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:delay,fill:'forwards'});
}
function setAutomatic(value){
 automatic=value;
 try{localStorage.setItem('werk-it.auto',value?'on':'off');}catch{}
 pace();
}
by('autoScene').onclick=()=>setAutomatic(!automatic);
by('autoSetting').onchange=e=>setAutomatic(e.target.checked);
document.addEventListener('visibilitychange',pace);
by('compareScene').addEventListener('click',()=>setAutomatic(false));
by('sceneDialogue').onclick=()=>by('closeScene').click();
pace();

function renderSceneStep() {
 const step = sceneSteps[sceneIndex];
 if(step.title)text('sceneTitle',step.title);
 const last = sceneIndex === sceneSteps.length - 1;
 const isShot = step.kind === 'shot';
 const next = sceneSteps[sceneIndex + 1];
 by('sceneDialogue').hidden = isShot;
 by('sceneShot').hidden = !isShot;
 by('sceneDialog').dataset.step = step.kind;
 text('sceneLocation',step.place.name);
 text('sceneCounter',(sceneIndex + 1) + ' / ' + sceneSteps.length);
 if (isShot) {
  text('sceneShotTitle',step.cut.title);
  text('sceneShotCopy',step.cut.caption);
 } else {
  renderLine(step.line);
 }
 sceneCast.show(castFor(sceneSteps,sceneIndex),closet.profile());
 sceneVisual.show(step,next);
 setLocationMusic(step.place.music ?? 'club');
 if (step.cut?.to === 'reopening' && !reopeningCuePlayed) {
  reopeningCuePlayed = true;
  playCue('reopening');
 }
 if (trackScene) {
  sceneBookmark.save({sceneId:shown,stepId:step.id,revision:state.revision,reopeningPlayed:reopeningCuePlayed});
 }
 by('previousLine').disabled = sceneIndex === 0;
 text('closeScene',last ? (lifePlayback&&!lifePlayback.outcome ? (lifePlayback.replay?'Voltar à história':'Começar tarefa') : 'Voltar ao tabuleiro') : next?.kind === 'shot' ? 'Ver cenário' : 'Continuar');
 const activity = last && activities.find(activity => activity.gate === shown);
 by('openSceneActivity').hidden = !activity;
 text('openSceneActivity',activity ? 'Jogar ' + activity.title : '');
 pace();
}

function sceneToResume() {
 const saved = sceneBookmark.read(state);
 if (!saved) return null;
 const scene = r.scenes.find(candidate => candidate.id === saved.sceneId);
 return scene ? {scene,stepId:saved.stepId,reopeningPlayed:saved.reopeningPlayed} : null;
}

function renderSceneResume() {
 const resume = !busy && !blocked ? sceneToResume() : null;
 by('sceneResume').hidden = !resume;
 if (resume) text('sceneResumeTitle',resume.scene.title);
}

let lifePlayback=null;
function playOutcome(entries){
 const scenes=entries.map(({family,step})=>lifeOutcome(family,step));
 lifePlayback={outcome:true};
 showScene(scenes[0],by('openLife'),{sequence:scenes.flatMap(scene=>sceneSequence(scene).map(step=>({...step,title:scene.title})))});
}
function playLife(family,step,origin,replay=false){
 if(busy||blocked||by('sceneDialog').open)return;
 if(by('lifeDialog').open&&!replay){
  by('lifeDialog').close();
  origin=by('openLife');
 }
 lifePlayback={family,step,replay};
 showScene(lifeScene(family,step),origin);
}
function showScene(scene, origin = by('deliver'), {track=false,stepId,reopeningPlayed=false,sequence} = {}) {
 if (by('sceneDialog').open) return;
 shown = scene.id;
 dialogueOrigin = origin;
 sceneSteps = sequence??sceneSequence(scene);
 sceneIndex = Math.max(0,sceneSteps.findIndex(step => step.id === stepId));
 reopeningCuePlayed = reopeningPlayed;
 trackScene = track;
 pausedScene = false;
 by('pauseScene').hidden = !track;
 sceneCast.reset();
 sceneVisual.reset();
 text('sceneTitle',scene.title);
 renderSceneStep();
 by('sceneDialog').showModal();
 by('sceneDialog').scrollTop=0;
 pace();
 by('closeScene').focus();
}

function showAchievement(id,{celebrate=false,reopeningPlayed=false,origin=document.activeElement}={}) {
 const data = Object.hasOwn(milestones,id) ? milestones[id] : null;
 if (!data || !state.unlockedScenes.includes(id) || document.querySelector('dialog[open]')) return false;
 achievementOrigin = origin;
 trophy(by('trophy'),data.chapter);
 text('achievementTitle',data.title);
 text('achievementDetail',data.detail);
 text('achievementProgress',data.chapter === 10 ? 'TEMPORADA 01 CONCLUÍDA' :
  'EPISÓDIO ' + String(data.chapter).padStart(2,'0') + ' CONCLUÍDO');
 by('achievementDialog').showModal();
 by('closeAchievement').focus();
 if (celebrate && !reopeningPlayed) playCue(data.chapter === 10 ? 'reopening' : 'reward');
 return true;
}

function returnFocus(origin) {
 const target = origin?.isConnected && origin.getClientRects().length > 0 && !origin.disabled ? origin :
  by('deliver').disabled ? by('openMenu') : by('deliver');
 target.focus({preventScroll:true});
}

function showFestival(completed=false) {
 if (busy || blocked || !state.unlockedScenes.includes('s01e10.final')) return;
 const dialog=by('festivalDialog');
 renderFestival(by('festivalContent'),state.festival,async action=>{
  if (busy) return;
  if (await apply(action) || blocked) dialog.close();
 },completed);
 text('closeFestival',state.festival?.active?'Continuar no tabuleiro':'Voltar ao tabuleiro');
 dialog.showModal();
 dialog.scrollTop=0;
 by('festivalTitle').focus({preventScroll:true});
}
by('openFestival').onclick=()=>showFestival();
by('festivalDialog').addEventListener('close',()=>by('openFestival').focus({preventScroll:true}));

by('reviewFinal').onclick = () => {
 if (!busy && !blocked) showAchievement(latestMilestone(state));
};
by('deliver').onclick = async () => {
 if (busy || blocked) return;
 const scene = r.pendingScene(state);
 if (scene) {
  await playPending();
 } else {
  const order = r.currentRequest(state);
  if (order) await apply({type:'deliver',id:order.id});
  else showAchievement(latestMilestone(state));
 }
};
by('closeScene').onclick = () => {
 if (sceneIndex < sceneSteps.length - 1) {
  sceneIndex++;
  renderSceneStep();
 } else by('sceneDialog').close();
};
by('previousLine').onclick = () => {
 if (sceneIndex <= 0) return;
 sceneIndex--;
 renderSceneStep();
 if (sceneIndex === 0) by('closeScene').focus();
};
by('resumeScene').onclick = () => {
 if (busy || blocked) return;
 const resume = sceneToResume();
 if (!resume) return;
 pendingAchievement = Object.hasOwn(milestones,resume.scene.id) ? resume.scene.id : null;
 showScene(resume.scene,by('resumeScene'),{track:true,stepId:resume.stepId,reopeningPlayed:resume.reopeningPlayed});
};
by('pauseScene').onclick = () => {
 pausedScene = true;
 by('sceneDialog').close();
};
by('sceneDialog').addEventListener('cancel',event => {
 if (lifePlayback) pausedScene=true;
 if (trackScene) {
  event.preventDefault();
  by('pauseScene').click();
 }
});
by('skipScene').onclick = () => by('sceneDialog').close();
by('openSceneActivity').onclick = () => {
 const activity = activities.find(activity => activity.gate === shown);
 if (!activity) return;
 by('sceneDialog').close();
 activityView.open(activity.id);
};
by('sceneDialog').addEventListener('close',async() => {
 clock.stop();
 const id = pendingAchievement;
 pendingAchievement = null;
 if (trackScene && !pausedScene) sceneBookmark.clear();
 renderSceneResume();
 sceneCast.reset();
 sceneVisual.reset();
 setLocationMusic(stage.dataset.location);
 if(lifePlayback){
  const {family,step,replay,outcome}=lifePlayback;
  lifePlayback=null;
  if(outcome){returnFocus(dialogueOrigin);return;}
  if(replay||pausedScene){returnFocus(dialogueOrigin);return;}
  if(by('lifeDialog').open)by('lifeDialog').close();
  if(await apply({type:'lifeIntro',family,step})){
   const target=trackLife(family)??by('openLife');
   target.focus();
   target.scrollIntoView({block:'center'});
  }
  return;
 }
 if(!pausedScene&&id===shown){
  const milestone=milestones[id];
  if(milestone.chapter===10&&showAchievement(id,{celebrate:true,reopeningPlayed:reopeningCuePlayed,origin:dialogueOrigin}))return;
  playCue('reward');
  announceFeedback('Episódio '+milestone.chapter+' concluído · '+milestone.title,{show:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   stage.animate?.([{opacity:.45,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450});
 }
 if(trackScene&&!pausedScene&&await playPending())return;
 if (!document.querySelector('dialog[open]')) returnFocus(dialogueOrigin);
});
by('closeAchievement').onclick = () => by('achievementDialog').close();
by('achievementDialog').addEventListener('close',() => returnFocus(achievementOrigin));

by('untrackLife').onclick=()=>{
 trackLife(null);
 by('openLife').focus({preventScroll:true});
};
by('toggleHint').onclick = () => {
 const wasEnabled=by('toggleHint').getAttribute('aria-pressed')==='true';
 if(tracking)trackLife(null);
 hintsPreference = !wasEnabled;
 try { localStorage.setItem('werk-it.hints',String(hintsPreference)); } catch { /* Session only. */ }
 renderHint();
};
by('store').onclick = () => {
 if (selected?.zone === 'board') apply({type:'store',from:selected.i});
};
by('discard').onclick = () => {
 if (busy || blocked || selected?.zone !== 'board') return;
 const value = state.board[selected.i];
 const needed = lifeRequest(state,value.family)?.requirements[0].level===value.level || r.currentRequest(state)?.requirements.some(q=>q.family===value.family && q.level===value.level);
 const warning = needed ? ' Este item faz parte do pedido atual.' : '';
 if (confirm('Descartar '+r.def(value).name+' (nível '+value.level+')?'+warning+' Não dá para desfazer.')) {
  apply({type:'discard',from:selected.i,confirmed:true});
 }
};
by('rest').onclick = () => apply({type:'rest'});
document.addEventListener('keydown',event => {
 if (event.key === 'Escape' && selected && !document.querySelector('dialog[open]')) select(null);
});

by('reset').onclick = async () => {
 if (!busy && confirm('Reiniciar toda a campanha? Exporte seu save antes se quiser preservar o progresso.')) {
  if (await persist(r.initial(),{replaceCampaign:true})) announceFeedback('Mudança reiniciada.',{show:true});
 }
};
by('exportSave').onclick = () => {
 if (busy) return;
 syncEnergy();
 const data = blocked && record ? record : encode(state);
 const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 const link = document.createElement('a');
 link.href = url;
 link.download = 'werk-it-save.json';
 link.click();
 setTimeout(() => URL.revokeObjectURL(url),1000);
};
by('importSave').onchange = async event => {
 const file = event.target.files?.[0];
 event.target.value = '';
 if (!file || busy) return;
 try {
  if (file.size > 1000000) throw Error('Arquivo muito grande.');
  const next = decode(JSON.parse(await file.text()));
  if (!next) throw Error('Save inválido ou versão incompatível.');
  if (confirm('Substituir a partida atual pelo save importado?')) await persist(next,{replaceCampaign:true});
 } catch (error) {
  text('saveStatus',error.message);
 }
};
by('restoreSave').onclick = async () => {
 if (!busy && recovery && confirm('Restaurar a última revisão válida?')) await persist(recovery,{replaceCampaign:true});
};

async function boot() {
 const loading = by('bootLoading');
 loading.hidden = false;
 try {
  store = await openStore();
  record = await store.read();
  readReady = true;
  const loaded = inspect(record);
  if (loaded.status === 'new' || loaded.status === 'ok') {
   state = recoverEnergy(loaded.state,Date.now());
   // Start the clock once for older saves, even when no move is made.
   if (state.energySince !== loaded.state.energySince && state.energySince !== undefined) {
    record = await store.write(record,state);
   }
   blocked = false;
   text('saveStatus',loaded.status === 'new' ? 'Nova partida · salvamento automático ativo.' : 'Partida restaurada.');
  } else {
   recovery = loaded.status === 'recover' ? loaded.state : null;
   text('saveStatus',loaded.status === 'future' ? 'Save de versão futura. Exporte antes de substituir.' :
    recovery ? 'Save danificado. Restaure a última revisão válida ou exporte o original.' : 'Save danificado. Exporte antes de reiniciar.');
  }
 } catch (error) {
  text('saveStatus','Não foi possível abrir o save: ' + error.message);
 } finally {
  busy = false;
  try {render();}
  finally {loading.hidden = true;}
 }
}

for (const [button,dialog] of Object.entries({openMenu:'menuDialog',openHome:'homeDialog',openHome2:'homeDialog'})) {
 by(button).onclick = () => {
  if (busy) return;
  if(dialog==='homeDialog'){
   const album=by('homeAlbum');
   album.hidden=!state.unlockedScenes.includes('s01e10.final');
   if(!album.hidden && !album.childElementCount) renderAlbum(album);
  }
  if(dialog==='menuDialog'&&blocked)by('saveOptions').open=true;
  by(dialog).showModal();
 };
}
by('menuLife').onclick=()=>{
 if(blocked||busy)return;
 by('menuDialog').close();
 by('openLife').click();
};
for (const [button,dialog,prepare] of [['openStory','storyDialog',renderStory],['openCollection','collectionDialog',renderCollection]]) {
 by(button).onclick = () => {
  prepare();
  by('menuDialog').close();
  by(dialog).showModal();
 };
 by(dialog).addEventListener('close',() => {
  if (!document.querySelector('dialog[open]')) by('openMenu').focus({preventScroll:true});
 });
}
by('openJourney').onclick = () => {
 if (busy || blocked) return;
 renderJourney(by('journeyContent'),state,{episodes,orders:r.orders,scenes:r.scenes,activities,bateuGate});
 renderCollections(by('journeyContent'),state);
 by('journeyDialog').showModal();
};
by('journeyDialog').addEventListener('close',()=>by('openJourney').focus({preventScroll:true}));
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => by(button.dataset.close).close();

const prefs = audioPrefs();
by('sfxToggle').checked = prefs.enabled;
by('sfxVolume').value = String(Math.round(prefs.volume * 100));
const music = musicPrefs();
by('musicToggle').checked = music.enabled;
by('musicVolume').value = String(Math.round(music.volume * 100));
function updateMusic() {
 setMusic(by('musicToggle').checked,Number(by('musicVolume').value) / 100);
 unlockAudio();
}
by('musicToggle').onchange = updateMusic;
by('musicVolume').oninput = updateMusic;
function updateAudio() {
 setAudio(by('sfxToggle').checked,Number(by('sfxVolume').value) / 100);
 unlockAudio();
}
by('sfxToggle').onchange = updateAudio;
by('sfxVolume').oninput = updateAudio;
by('testSound').onclick = async () => {
 await unlockAudio();
 playCue('merge');
};
document.addEventListener('pointerdown',unlockAudio,{passive:true});
document.addEventListener('keydown',unlockAudio);
document.addEventListener('click',unlockAudio);
document.addEventListener('visibilitychange',syncAudioVisibility);
document.addEventListener('visibilitychange',() => { if (!document.hidden) syncEnergy(); });
window.addEventListener('pageshow',() => syncEnergy());
setInterval(() => { if (!document.hidden) syncEnergy(); },1000);
installPhone({getState:() => state, commit:apply});
const activityView = installActivities({getState:() => state, commit:apply, renderProp:(family,level) => visual(r.catalog[family][level - 1])});
installDrag({getState:() => state, commit:apply, onCancel:() => {
 announceFeedback('Para mover, solte num espaço livre. Para combinar, junte dois itens iguais no tabuleiro.',{show:true});
}});

boot().then(()=>{if(!sceneToResume())return playPending();});
