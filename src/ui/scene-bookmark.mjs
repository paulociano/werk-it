const key = 'werk-it.scene-bookmark.v1';

function validBookmark(mark) {
 return typeof mark?.sceneId === 'string' && typeof mark.stepId === 'string' &&
  Number.isSafeInteger(mark.revision) && mark.revision >= 0 && typeof mark.reopeningPlayed === 'boolean';
}

export function createSceneBookmark(storage) {
 let current = null;

 try {
  const saved = JSON.parse(storage.getItem(key));
  if (validBookmark(saved)) current = saved;
 } catch {}

 function read(state) {
  if (!current || current.sceneId !== state.unlockedScenes.at(-1) || current.revision > state.revision) return null;
  return current;
 }

 function save(mark) {
  if (!validBookmark(mark)) return;
  current = mark;
  try {storage.setItem(key,JSON.stringify(mark));} catch {}
 }

 function clear() {
  current = null;
  try {storage.removeItem(key);} catch {}
 }

 return {read,save,clear};
}
