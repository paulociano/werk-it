import {dialogue,expressionFrames,expressionPath,portraitCandidates,availableArt,availableExpressionArt} from '../src/ui/e01-story.mjs';
import {rules as r} from '../src/core/e01.mjs';
import {extraScenes} from '../src/core/e02-content.mjs';
function check(v,m){if(!v)throw Error(m);console.log('PASS '+m);}
const scenes=[...r.scenes,...extraScenes];
const lines=scenes.flatMap(dialogue);
check(lines.length===22,'22 authored dialogue lines');
check(lines.every(l=>l.expression&&l.expressionPortrait&&l.portrait),'All lines have valid expression and neutral');
check(Object.values(expressionFrames).every(frames=>frames.length===6&&new Set(frames).size===6),'Six unique frames per character');
check(expressionPath('Narrador','laugh')===null&&expressionPath('Davi','indignation')===null&&expressionPath('constructor','laugh')===null,'Unsupported speaker and expression safe');
check(lines.filter(l=>l.speaker==='Davi').every(l=>JSON.stringify(portraitCandidates(l))===JSON.stringify([l.portrait])),'Davi pending frames keep neutral only');
const l=lines[0],ready=new Set([l.expressionPortrait,l.portrait]);
check(portraitCandidates(l,ready).join('|')===l.expressionPortrait+'|'+l.portrait,'Registered expression before neutral');
check(portraitCandidates(l,new Set()).length===0,'No registered asset yields initial fallback');
check(availableExpressionArt.size===24&&lines.every(l=>availableArt.has(l.expressionPortrait)===(l.speaker!=='Davi')),'24 safe frames registered (12 existing + 12 approved B009); base held');
check(dialogue({id:'other',lines:['Narrador: Oi']})[0].portrait===null,'Unknown speaker safe');
check(lines.filter(l=>l.speaker!=='Davi').every(l=>portraitCandidates(l).join('|')===l.expressionPortrait+'|'+l.portrait),'Dália and Caio expression first, neutral second');
