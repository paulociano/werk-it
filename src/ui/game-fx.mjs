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
function burst(el,label){if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const layer=document.getElementById('fxLayer'),b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;for(let i=0;i<8;i++){const p=document.createElement('span'),a=i*Math.PI/4;p.className='fx-particle';p.style.left=x+'px';p.style.top=y+'px';const distance=i%2===0?52:36;p.style.setProperty('--sparkle-size',(i%2===0?20:14)+'px');p.style.setProperty('--dx',Math.cos(a)*distance+'px');p.style.setProperty('--dy',Math.sin(a)*distance+'px');layer.append(p);setTimeout(()=>p.remove(),550);}if(label){const p=document.createElement('span');p.className='fx-label';p.textContent=label;p.style.left=x+'px';p.style.top=y+'px';layer.append(p);setTimeout(()=>p.remove(),700);}}
export function playEffect(e){if(!e)return;playCue(e.kind);const board=document.getElementById('board');if(e.kind==='spawn'||e.kind==='merge'){const cell=board.children[e.i];pulse(cell,'fx-'+e.kind);if(e.kind==='merge')burst(cell,'NÍVEL '+e.level+'!');}else if(e.kind==='reward'){pulse(document.querySelector('.hud'),'fx-reward');burst(document.getElementById('deliver'),'+'+e.coins+' moedas');}else if(e.kind==='scene'&&e.reform){pulse(document.querySelector('.stage'),'fx-reform');}else if(e.kind==='rest'){pulse(document.querySelector('.hud'),'fx-reward');}}
export function animateLine(){pulse(document.querySelector('.speech'),'fx-line');}
