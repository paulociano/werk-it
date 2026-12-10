import assert from 'node:assert/strict';
import {createSceneBookmark} from '../src/ui/scene-bookmark.mjs';

const contents = new Map();
const storage = {
 getItem:key => contents.get(key) ?? null,
 setItem:(key,value) => contents.set(key,value),
 removeItem:key => contents.delete(key)
};

const mark = {
 sceneId:'s01e01.reforma',stepId:'s01e01.reforma.shot.apartment-after',
 revision:29,reopeningPlayed:false
};
const state = {revision:29,unlockedScenes:['s01e01.s03',mark.sceneId]};

const book = createSceneBookmark(storage);
assert.equal(book.read(state),null);
book.save(mark);
assert.deepEqual(createSceneBookmark(storage).read(state),mark);
assert.deepEqual(book.read({...state,revision:30}),mark);
assert.equal(book.read({...state,revision:28}),null);
assert.equal(book.read({...state,unlockedScenes:[...state.unlockedScenes,'s01e01.s05']}),null);
book.clear();
assert.equal(createSceneBookmark(storage).read(state),null);

const malformed = createSceneBookmark({...storage,getItem:() => '{broken'});
assert.equal(malformed.read(state),null);
malformed.save({...mark,revision:-1});
assert.equal(malformed.read(state),null);

const deny = () => {throw Error('Storage unavailable');};
const ephemeral = createSceneBookmark({getItem:deny,setItem:deny,removeItem:deny});
ephemeral.save(mark);
assert.deepEqual(ephemeral.read(state),mark);
ephemeral.clear();
assert.equal(ephemeral.read(state),null);
console.log('PASS checkpoint da cena na aba, progresso compatível e fallback de armazenamento');
