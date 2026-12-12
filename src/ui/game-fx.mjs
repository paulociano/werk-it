import {playCue} from './game-audio.mjs';
// Effects are derived from committed state, never from speculative input.
export function effectFor(before,after,action){
 if(action.type==='spawn'){const i=after.board.findIndex((v,i)=>v?.kind==='item'&&before.board[i]===null);return i<0?null:{kind:'spawn',i};}
 if(action.type==='move'&&after.board[action.to]?.level>before.board[action.from]?.level)return {kind:'merge',i:action.to,level:after.board[action.to].level};
 if(action.type==='bateu')return {kind:'reward',coins:after.coins-before.coins,stars:0};
 if(action.type==='deliver')return {kind:'reward',coins:after.coins-before.coins,stars:after.stars-before.stars};
 if(action.type==='scene')return {kind:'scene',reform:action.id==='s01e01.reforma'};
 if(action.type==='rest')return {kind:'rest'};
 return null;
}
export function pulse(el,cls) {
 if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const target = cls==='fx-spawn' || cls==='fx-merge' ? el.querySelector('img') :
  cls==='fx-reform' ? el.querySelector('.apartment-figure') : el;
 const name = {'fx-line':'speech-in','fx-spawn':'spawn','fx-merge':'merge','fx-reform':'scene-in','fx-reward':'reward'}[cls];
 if (el.classList.contains(cls)) {
  const current = target?.getAnimations?.().find(animation=>animation.animationName===name);
  if (current) {
   current.currentTime = 0;
   current.play();
   return;
  }
 }
 el.classList.add(cls);
}
function burst(el,label,sheet){if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const layer=document.getElementById('fxLayer'),b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;const sprite=document.createElement('span');
 sprite.className='sheet-fx';
 sprite.style.left=x+'px';
 sprite.style.top=y+'px';
 sprite.style.backgroundImage='url("../public/assets/sheets/'+sheet+'.webp")';
 if(sheet==='fx_spawn') sprite.classList.add('spawn-fx');
 layer.append(sprite);
 sprite.onanimationend=()=>sprite.remove();
 setTimeout(()=>sprite.remove(),750);
 if(label){const p=document.createElement('span');p.className='fx-label';p.textContent=label;p.style.left=x+'px';p.style.top=y+'px';layer.append(p);setTimeout(()=>p.remove(),700);}}
export function playEffect(e){if(!e)return;playCue(e.kind);const board=document.getElementById('board');if(e.kind==='spawn'||e.kind==='merge'){const cell=board.children[e.i];pulse(cell,'fx-'+e.kind);if(e.kind==='merge')burst(cell,'NÍVEL '+e.level+'!',e.level===6?'fx_merge_max':'fx_merge_pop');else burst(cell,'','fx_spawn');}else if(e.kind==='reward'){pulse(document.querySelector('.hud'),'fx-reward');burst(document.getElementById('deliver'),'+'+e.coins+' moedas','fx_reward_coins');}else if(e.kind==='scene'&&e.reform){pulse(document.querySelector('.stage'),'fx-reform');}else if(e.kind==='rest'){pulse(document.querySelector('.hud'),'fx-reward');}}
export function animateLine(){pulse(document.querySelector('.speech'),'fx-line');}
