import {defaults,looks,daviPortraitCandidates,daviPortrait} from '../src/core/avatar-profile.mjs';
import {expressionPath,expressionFrames,availableExpressionArt,availableArt} from '../src/ui/e01-story.mjs';
let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const all=new Set(Object.keys(looks).flatMap(look=>expressionFrames.Davi.map(e=>expressionPath('Davi',e,look))));
for(const look of Object.keys(looks))for(const expression of expressionFrames.Davi){
 const profile={...defaults,look},neutral=daviPortrait(profile),line={expression,portrait:'characters/davi_portrait_neutral.png'},path=expressionPath('Davi',expression,look);
 check(all.has(path),'canonical '+look+' '+expression);
 const live=daviPortraitCandidates(profile,line,availableArt);
 check(live[0]===(look==='preset-a'?neutral:path),'live gate '+look+' '+expression);
 check(availableExpressionArt.has(path)===(look!=='preset-a'),'approval registration '+look+' '+expression);
 const hypothetical=daviPortraitCandidates(profile,line,all);
 check(hypothetical[0]===path&&hypothetical[1]===neutral,'expression then same-look neutral '+look+' '+expression);
 const fallback=daviPortraitCandidates(profile,line,new Set([...all].filter(x=>x!==path)));
 check(fallback[0]===neutral,'missing expression uses matching neutral '+look+' '+expression);
 check(look==='preset-a'||live.length===2&&live[1]===neutral,'no cross-outfit fallback '+look+' '+expression);
}
check(expressionPath('Davi','laugh','constructor')===null,'invalid look');
check(daviPortraitCandidates({...defaults,look:'party'},{expression:'unknown'},all)[0]===looks.party.portrait,'invalid expression safe');
check(daviPortraitCandidates({...defaults,look:'party'},{expression:'laugh'},[expressionPath('Davi','laugh','work')]).join('|')===looks.party.portrait,'unapproved/cross-outfit path blocked');
console.log('PASS '+count+' B009 outfit/expressions/fallback checks');