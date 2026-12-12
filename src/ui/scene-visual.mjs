// The artwork is presentation only. Its loading never holds the dialogue controls.
export function createSceneVisual({frame,compare,asset}) {
 const images = new Map();
 let previousStep = null;
 let request = 0;
 let showingBefore = false;

 function reset() {
  request++;
  previousStep = null;
  images.clear();
  frame.replaceChildren();
  frame.style.removeProperty('--scene-fill');
  delete frame.dataset.motion;
  delete frame.dataset.before;
  compare.hidden = true;
 }

 async function decodeImage(place,priority) {
  const img = document.createElement('img');
  img.className = 'scene-art';
  img.alt = place.description;
  if (place.lighting) img.dataset.lighting = place.lighting;
  img.width = 1536;
  img.height = 1024;
  img.fetchPriority = priority;
  img.src = asset + place.source;
  try {
   await img.decode();
   return img;
  } catch {
   return null;
  }
 }

 function imageFor(place,priority = 'auto') {
  if (!images.has(place)) images.set(place,decodeImage(place,priority));
  return images.get(place);
 }

 function prepare(next) {
  if (next && !navigator.connection?.saveData) imageFor(next.place,'low');
 }

 function setFill(img) {
  if (img) frame.style.setProperty('--scene-fill','url("' + img.src + '")');
  else frame.style.removeProperty('--scene-fill');
 }

 function updateComparison() {
  frame.dataset.before = String(showingBefore);
  compare.textContent = showingBefore ? 'Ver depois' : 'Ver antes';
  for (const img of frame.querySelectorAll('img')) {
   const active = showingBefore === (img.dataset.layer === 'previous');
   img.setAttribute('aria-hidden',String(!active));
   if (active) setFill(img);
  }
 }

 compare.onclick = () => {
  showingBefore = !showingBefore;
  delete frame.dataset.motion;
  updateComparison();
 };

 async function show(step,next) {
  if (previousStep === step || (previousStep?.kind === 'line' && step.kind === 'line' && previousStep.place === step.place)) {
   prepare(next);
   return;
  }
  previousStep = step;
  const revision = ++request;
  showingBefore = false;
  compare.hidden = true;
  delete frame.dataset.motion;
  frame.dataset.before = 'false';
  const cut = step.kind === 'shot';
  const [current,previous] = await Promise.all([
   imageFor(step.place),
   cut && step.previous ? imageFor(step.previous) : null
  ]);
  if (revision !== request) return;

  if (previous) {
   previous.dataset.layer = 'previous';
   previous.setAttribute('aria-hidden',String(!!current));
  }
  if (current) {
   current.dataset.layer = 'current';
   current.removeAttribute('aria-hidden');
  }
  frame.replaceChildren(...[previous,current].filter(Boolean));
  setFill(current ?? previous);
  if (!current && !previous) {
   const fallback = document.createElement('p');
   fallback.className = 'scene-art-fallback';
   fallback.textContent = step.place.description;
   frame.append(fallback);
  }

  if (current && previous) {
   frame.dataset.motion = step.cut.motion ?? 'fade';
   compare.hidden = !step.cut.motion;
   updateComparison();
  }
  prepare(next);
 }

 return {reset,show};
}
