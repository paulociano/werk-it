import {legacyBoard} from './legacy-board.mjs';
import {rules as r} from '../src/core/campaign.mjs';
import {e03Scenes} from '../src/core/e03-content.mjs';
import {dialogue,portraitCandidates} from '../src/ui/e01-story.mjs';
import {nextHint} from '../src/core/hints.mjs';
import {validState,encode,decode} from '../src/core/campaign-save.mjs';
function check(x,m){if(!x)throw Error(m);console.log('PASS '+m);}
let s=r.initial(),old=null;
for(let i=0;i<300;i++){const h=nextHint(s,r);if(s.unlockedScenes.includes('s01e03.final'))break;const x=r.transition(s,h.action);check(x.ok&&validState(x.state),'valid '+i);s=x.state;if(s.completed.length===10&&s.unlockedScenes.length===6&&!old)old=JSON.parse(JSON.stringify(s));}
check(old&&r.nextOrder(old).id==='o11','E03 unlocked only after E02');
check(s.completed.length===13&&s.unlockedScenes.length===8&&s.stars===0,'E03 complete');
check(r.nextOrder(s)?.id==='o14'&&!r.pendingScene(s),'next episode without duplicate scene');
check(JSON.stringify(decode(encode(s)))===JSON.stringify(s),'current save roundtrip');
check(!decode({saveVersion:3,catalogVersion:'campaign-0.8',contentVersion:'campaign-0.8',state:legacyBoard(s)}),'reject E03 in legacy envelope');
for(const scene of e03Scenes)for(const line of dialogue(scene)){check(portraitCandidates(line).length>0,'portrait '+line.id);}
