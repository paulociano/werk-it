// Reading time includes a beat for the actor's entrance and the final action.
export function readingTime(step,last=false){
 const copy=step.line?.text??step.cut.caption;
 return Math.min(11000,Math.max(2400,1000+copy.split(/\s+/).length*320))+(last?900:0);
}
export function sceneClock(advance,schedule=setTimeout,cancel=clearTimeout){
 let id,revision=0;
 function stop(){
  revision++;
  cancel(id);
 }
 function start(delay){
  stop();
  const token=revision;
  id=schedule(()=>{if(token===revision)advance();},delay);
 }
 return {stop,start};
}
