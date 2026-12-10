import {rules as coffee} from './coffee.mjs';
import {campaign} from './e01.mjs';
import {extraCatalog,extraGenerators,extraOrders,extraScenes,activateGenerators} from './e02-content.mjs';
import {e03Orders,e03Scenes} from './e03-content.mjs';
import {seasonCatalog, seasonGenerators, seasonOrders, seasonScenes} from './season-one.mjs';
import {claimActivity} from './activities.mjs';
import {claimBateu} from './bateu.mjs';
import {buyBackdrop} from './backdrops.mjs';
export const rules=campaign(coffee,{catalog:{...extraCatalog,...seasonCatalog},generators:{...extraGenerators,...seasonGenerators},orders:[...extraOrders,...e03Orders,...seasonOrders],scenes:[...extraScenes,...e03Scenes,...seasonScenes],activate:activateGenerators,claimBateu,claimActivity,buyBackdrop});
