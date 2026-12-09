import {daviPortraitCandidates} from '../core/avatar-profile.mjs';
import {availableArt,expressionFrames} from './e01-story.mjs';
export const expressionLabels=Object.freeze({neutral:'Neutro',laugh:'Gargalhada',surprise:'Espanto',shade:'Deboche',embarrassment:'Constrangimento',determination:'Determinação',sadness:'Tristeza'});
export function closetExpressionOptions(profile,art=availableArt){
 return ['neutral',...expressionFrames.Davi.filter(expression=>daviPortraitCandidates(profile,{expression},art)[0]!==daviPortraitCandidates(profile,{},art)[0])];
}
export function closetPreviewCandidates(profile,expression,art=availableArt){
 const chosen=closetExpressionOptions(profile,art).includes(expression)?expression:'neutral';
 return daviPortraitCandidates(profile,{expression:chosen==='neutral'?null:chosen},art);
}
