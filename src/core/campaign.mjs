import {festival,festivalOrder,switchFestival} from './festival.mjs';
import {encore,nextEncore} from './encore.mjs';
import {rules as coffee} from './coffee.mjs';
import {campaign} from './e01.mjs';
import {extraCatalog,extraGenerators,extraOrders,extraScenes,activateGenerators} from './e02-content.mjs';
import {e03Orders,e03Scenes} from './e03-content.mjs';
import {episodes,seasonCatalog, seasonGenerators, seasonOrders, seasonScenes} from './season-one.mjs';
import {claimActivity} from './activities.mjs';
import {claimBateu} from './bateu.mjs';
import {buyBackdrop} from './backdrops.mjs';
import {columns,boardSize,lifeCatalog,lifeGenerators,progress,beginLife,advanceLifeBatch,advanceLife} from './life.mjs';

const additions={...seasonGenerators,...lifeGenerators};
export function installGenerators(state){
 const board=state.board.slice();
 for(const [family,g] of Object.entries(additions)){
  if(progress(state,family)===3)continue;
  board[g.cell]=g.after&&!state.unlockedScenes.includes(g.after)
   ?{kind:'locked'}:{kind:'generator',family};
 }
 return {...state,board};
}
export const rules=campaign(coffee,{
 columns,boardSize,episodes,encore,festival,festivalOrder,switchFestival,nextEncore,
 catalog:{...extraCatalog,...seasonCatalog,...lifeCatalog},
 generators:{...extraGenerators,...additions},
 orders:[...extraOrders,...e03Orders,...seasonOrders],
 scenes:[...extraScenes,...e03Scenes,...seasonScenes],
 activate:state=>installGenerators(activateGenerators(state)),
 claimBateu,claimActivity,buyBackdrop,beginLife,advanceLifeBatch,advanceLife
});
