import {tile} from './collections.mjs';
import {activities, dateReplies, roundsById, searchGoals, searchProps} from '../core/activities.mjs';
import {playCue} from './game-audio.mjs';
import {activityArt,previewImage} from './batch013-art.mjs';

export function installActivities({getState, commit, renderProp}) {
 const by = id => document.getElementById(id);
 const dialog = by('activitiesDialog');
 const content = by('activityContent');
 const status = by('activityStatus');
 const title = by('activitiesTitle');
 const back = by('backActivities');
 const art=by('activityArt');
 let game = null;

 function action(text, callback) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', callback);
  return button;
 }

 function showArt(id) {
  art.hidden=true;
  art.replaceChildren();
  const def=Object.hasOwn(activityArt,id)?activityArt[id]:null;
  if(!def) return;
  const img=previewImage(def,{onload:loaded=>{if(art.firstChild===loaded) art.hidden=false;},onfailure:failed=>{if(art.firstChild===failed) art.hidden=true;}});
  art.append(img);
 }

 function list(focus = false) {
  showArt(null);
  game = null;
  back.hidden = true;
  title.textContent = 'Fora do tabuleiro';
  status.textContent = 'Atividades que você pode jogar a qualquer momento depois de liberar.';
  const state = getState();
  content.replaceChildren(...activities.map(activity => {
   const unlocked = state.unlockedScenes.includes(activity.gate);
   const row = document.createElement('div');
   row.className = 'activity-row';
   const button = action(activity.title, () => start(activity));
   button.disabled = !unlocked;
   const description = document.createElement('p');
   const episode = Number(activity.gate.slice(4, 6));
   const result = state.activities?.[activity.id];
   if (result) {
    const icon=document.createElement("span");
    icon.setAttribute("aria-hidden","true");
    tile(icon,"achievement_season01_b",4);
    button.prepend(icon);
   }
   description.textContent = unlocked ? (result?'Concluído · ':'') + activity.description : 'Libera no episódio ' + episode + '.';
   row.append(button, description);
   return row;
  }));
  if (focus) (content.querySelector('button:not(:disabled)') ?? by('closeActivities')).focus();
 }

 function start(activity) {
  game = {activity, step:0, saving:false};
  back.hidden = false;
  title.textContent = activity.title;
  showArt(activity.id);
  status.textContent = '';
  if (activity.id === 'camarim') renderSearch();
  else if (activity.id === 'date') renderDate();
  else renderRound();
  prompt().focus();
 }

 function prompt(text) {
  if (text === undefined) return by('activityPrompt');
  const heading = document.createElement('p');
  heading.id = 'activityPrompt';
  heading.className = 'activity-prompt';
  heading.tabIndex = -1;
  heading.textContent = text;
  content.replaceChildren(heading);
  return heading;
 }

 async function finish(result, message, cue = "reward") {
  const current = game;
  if (current.saving) return;
  current.saving = true;
  const already = Object.hasOwn(getState().activities ?? {}, current.activity.id);
  if (!already && !await commit({type:'activity', id:current.activity.id, result})) {
   if (game === current) {
    current.saving = false;
    status.textContent = 'O jogo não conseguiu salvar esta atividade. Confira o save em Bastidores.';
   }
   return;
  }
  if (game !== current || !dialog.open) return;
  status.textContent = '';
  const heading = prompt(message);
  const summary = document.createElement('p');
  summary.textContent = already ? 'Feito! Esta foi uma reprise.' : 'Atividade concluída e salva.';
  content.append(summary, action('Jogar de novo', () => start(current.activity)));
  heading.focus();
  playCue(cue);
 }

 function renderSearch() {
  const goal = searchGoals[game.step];
  const heading = prompt(goal.clue);
  heading.setAttribute('aria-live','polite');
  const scene = document.createElement('div');
  scene.className = 'search-scene';
  scene.setAttribute('role','group');
  scene.setAttribute('aria-label','Objetos no camarim');
  for (const [index, prop] of searchProps.entries()) {
   const found = searchGoals.slice(0, game.step).some(item => item.index === index);
   const button = action('', async () => {
    if (game.saving) return;
    if (index !== goal.index) {
     status.textContent = prop.name + '. A pista aponta para outro objeto.';
     playCue('invalid');
     return;
    }
    if (game.step === searchGoals.length - 1) {
     await finish('found', goal.response, 'clue');
     return;
    }
    status.textContent = goal.response;
    playCue('clue');
    game.step++;
    renderSearch();
    prompt().focus();
   });
   button.className = 'search-prop';
   button.disabled = found;
   button.setAttribute('aria-label', prop.name + (found?' · encontrado':''));
   button.style.setProperty('--x', prop.x + '%');
   button.style.setProperty('--y', prop.y + '%');
   button.append(renderProp(prop.family, prop.level));
   if (found) {
    const check = document.createElement('span');
    check.textContent = '✓';
    check.setAttribute('aria-hidden','true');
    button.append(check);
   }
   scene.append(button);
  }
  const count = document.createElement('p');
  count.className = 'activity-progress';
  count.textContent = game.step + ' / ' + searchGoals.length + ' pistas encontradas';
  content.append(scene,count);
 }

 function renderDate() {
  prompt('Caio: Ainda topo o café. Se preferir ir pra casa ou só bater papo, fica tudo bem.');
  const choices = document.createElement('div');
  choices.className = 'activity-choices';
  for (const reply of dateReplies) {
   choices.append(action(reply.choice, () => finish(reply.result, reply.response)));
  }
  content.append(choices);
 }

 function renderRound() {
  const rounds = roundsById[game.activity.id];
  const round = rounds[game.step];
  const heading = prompt(round.cue);
  heading.setAttribute('aria-live','polite');
  const choices = document.createElement('div');
  choices.className = 'activity-choices';
  round.choices.forEach((choice,index) => choices.append(action(choice, async () => {
   if (game.saving) return;
   if (index !== round.answer) {
    status.textContent = 'Confira a deixa e tente de novo.';
    playCue('invalid');
   } else if (game.step === rounds.length - 1) {
    await finish(game.activity.results[0], round.response);
   } else {
    status.textContent = round.response;
    playCue('merge');
    game.step++;
    renderRound();
    prompt().focus();
   }
  })));
  const count = document.createElement('p');
  count.className = 'activity-progress';
  count.textContent = (game.step + 1) + ' / ' + rounds.length;
  content.append(choices,count);
 }

 function open(id) {
  const activity = activities.find(activity => activity.id === id);
  if (activity && getState().unlockedScenes.includes(activity.gate)) {
   dialog.showModal();
   start(activity);
  } else {
   list();
   dialog.showModal();
  }
 }

 by('openActivities').onclick = () => open();
 back.onclick = () => list(true);
 dialog.addEventListener('close', () => {
  showArt(null);
  game = null;
  by('openActivities').focus({preventScroll:true});
 });
 return {open};
}
