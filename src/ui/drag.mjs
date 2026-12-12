import {lifeCatalog} from '../core/life.mjs';
function dropAction(s,source,target){
 if(!source||!target||!["board","inventory"].includes(source.zone)||!["board","inventory"].includes(target.zone))return null;
 const get=p=>Number.isInteger(p.i)?s[p.zone][p.i]:undefined;
 const v=get(source),d=get(target);if(v?.kind!=="item"||v.id!==source.id||s.revision!==source.revision||d===undefined)return null;
 if(source.zone==="board"&&target.zone==="board"){if(source.i===target.i)return null;if(d===null||d?.kind==="item"&&v.id!==d.id&&v.family===d.family&&v.level===d.level&&v.level<(lifeCatalog[v.family]?.length??6))return {type:"move",from:source.i,to:target.i};}
 if(source.zone==="board"&&target.zone==="inventory"&&d===null)return {type:"store",from:source.i,slot:target.i};
 if(source.zone==="inventory"&&target.zone==="board"&&d===null)return {type:"retrieve",slot:source.i,to:target.i};
 return null;
}
export {dropAction};
export function installDrag({getState,commit,onCancel}){
 const zones=["board","inventory"];let active=null,swallow=false;
 function cellAt(el){const cell=el?.closest?.(".cell[data-idx]");const zone=cell?.parentElement?.id;if(!zones.includes(zone))return null;return {cell,zone,i:Number(cell.dataset.idx)};}
 function clearTarget(){if(active?.target){active.target.cell.classList.remove("drop-valid","drop-invalid");active.target=null;}}
 function clear(){if(!active)return;const a=active;clearTarget();active=null;a.cell.classList.remove("drag-source");a.ghost?.remove();if(a.dragging&&a.cell.hasPointerCapture?.(a.pointerId))a.cell.releasePointerCapture(a.pointerId);}
 function cancel(){if(active?.dragging)swallow=true;clear();}
 function position(e){
  const t=cellAt(document.elementFromPoint(e.clientX,e.clientY));
  const style=active.ghost.style;
  if ('translate' in style) style.translate=e.clientX+'px '+e.clientY+'px';
  else {
   style.left=e.clientX+'px';
   style.top=e.clientY+'px';
  }
  if(t?.cell===active.target?.cell)return;
  clearTarget();
  if(t){
   active.target=t;
   t.cell.classList.add(dropAction(getState(),active.source,t)?'drop-valid':'drop-invalid');
  }
 }
 document.addEventListener("pointerdown",e=>{if(active)return;swallow=false;if(e.button!==0||!e.isPrimary)return;const p=cellAt(e.target);if(!p)return;const state=getState(),v=state[p.zone][p.i];if(v?.kind!=="item")return;active={...p,pointerId:e.pointerId,x:e.clientX,y:e.clientY,dragging:false,source:{zone:p.zone,i:p.i,id:v.id,revision:state.revision}};},true);
 document.addEventListener("pointermove",e=>{if(!active||e.pointerId!==active.pointerId)return;if(!active.dragging){if(Math.hypot(e.clientX-active.x,e.clientY-active.y)<6)return;active.dragging=true;const box=active.cell.getBoundingClientRect(),g=active.cell.cloneNode(true);g.className="cell drag-ghost";g.removeAttribute("id");g.removeAttribute("data-idx");g.setAttribute("aria-hidden","true");g.tabIndex=-1;g.style.left=g.style.top="0";g.style.width=box.width+"px";g.style.height=box.height+"px";document.body.append(g);active.ghost=g;active.cell.classList.add("drag-source");try{active.cell.setPointerCapture(e.pointerId);}catch{}}
 if(e.cancelable)e.preventDefault();position(e);},{capture:true,passive:false});
 document.addEventListener("pointerup",e=>{
  if(!active||e.pointerId!==active.pointerId)return;
  const target=cellAt(document.elementFromPoint(e.clientX,e.clientY));
  if(!active.dragging){
   const origin=active.cell;
   clear();
   // Touch browsers can suppress the compatibility click after a captured drag.
   // Use the same selection callback for a stationary tap and consume any native duplicate.
   if(e.pointerType==="touch"&&target?.cell===origin){
    swallow=true;
    origin.click();
   }
   return;
  }
  const action=dropAction(getState(),active.source,target);
  swallow=true;
  clear();
  if(e.cancelable)e.preventDefault();
  if(action)commit(action);
  else onCancel?.();
 },true);
 document.addEventListener("pointercancel",e=>{if(active?.pointerId===e.pointerId)cancel();},true);
 document.addEventListener("lostpointercapture",e=>{if(active?.pointerId===e.pointerId)cancel();},true);
 document.addEventListener("click",e=>{if(swallow&&e.detail!==0){swallow=false;e.preventDefault();e.stopImmediatePropagation();}},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active)cancel();},true);
 document.addEventListener("dragstart",e=>{if(cellAt(e.target))e.preventDefault();},true);
 window.addEventListener("blur",cancel);document.addEventListener("visibilitychange",()=>{if(document.hidden)cancel();});
}
