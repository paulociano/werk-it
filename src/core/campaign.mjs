import {rules as coffee} from './coffee.mjs';
import {campaign} from './e01.mjs';
import {extraCatalog,extraGenerators,extraOrders,extraScenes,activateGenerators} from './e02-content.mjs';
import {claimBateu} from './bateu.mjs';
export const rules=campaign(coffee,{catalog:extraCatalog,generators:extraGenerators,orders:extraOrders,scenes:extraScenes,activate:activateGenerators,claimBateu});
