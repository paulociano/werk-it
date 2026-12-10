export const cues = {
 spawn:[[350,.07],[620,.09]],
 merge:[[523,.07],[659,.07],[880,.12]],
 reward:[[659,.07],[784,.07],[1047,.10],[1319,.15]],
 scene:[[440,.09],[660,.13]],
 rest:[[330,.09],[440,.10],[550,.13]],
 invalid:[[196,.10],[147,.10]],
 message:[[784,.055],[988,.08]]
};

const musicTracks = {
 apartment:new URL('../../public/assets/audio/music/apartment_cafe_loop.ogg',import.meta.url).href,
 club:new URL('../../public/assets/audio/music/ultimo_salto_loop.ogg',import.meta.url).href
};
const recordings = {
 clue:{src:new URL('../../public/assets/audio/sfx/clue_found.ogg',import.meta.url).href,fallback:'merge'},
 reopening:{src:new URL('../../public/assets/audio/sfx/reopening_sting.ogg',import.meta.url).href,fallback:'reward'}
};

let context = null;
let bus = null;
let voices = 0;
let lastCue = 0;
let enabled = true;
let volume = .35;
let musicEnabled = true;
let musicVolume = .18;
let musicUnlocked = false;
let playing = null;
let music = null;
let track = musicTracks.apartment;

const clamp = value => Math.max(0,Math.min(1,value));

function storedVolume(key, fallback) {
 const value = localStorage.getItem(key);
 return value !== null && Number.isFinite(Number(value)) ? clamp(Number(value)) : fallback;
}

try {
 enabled = localStorage.getItem('werk-it-sfx') !== 'off';
 volume = storedVolume('werk-it-sfx-volume',volume);
 const savedMusic = localStorage.getItem('werk-it-music');
 musicEnabled = savedMusic === null ? enabled : savedMusic !== 'off';
 musicVolume = storedVolume('werk-it-music-volume',musicVolume);
} catch {}

export function audioPrefs() {
 return {enabled,volume};
}

export function musicPrefs() {
 return {enabled:musicEnabled,volume:musicVolume};
}

function syncMusic() {
 if (!musicUnlocked || !musicEnabled || musicVolume === 0 || document.hidden || playing?.name === 'reopening') {
  music?.pause();
  return;
 }
 if (!music) {
  music = new Audio();
  music.preload = 'none';
  music.loop = true;
 }
 if (music.src !== track) music.src = track;
 music.volume = musicVolume;
 if (music.paused) music.play().catch(() => {});
}

export function setLocationMusic(location) {
 const next = location === 'apartment' || location === 'cafe' ? musicTracks.apartment : musicTracks.club;
 if (next === track) return;
 track = next;
 syncMusic();
}

export function setMusic(on, level) {
 musicEnabled = Boolean(on);
 musicVolume = clamp(level);
 try {
  localStorage.setItem('werk-it-music',musicEnabled ? 'on' : 'off');
  localStorage.setItem('werk-it-music-volume',String(musicVolume));
 } catch {}
 syncMusic();
}

export function setAudio(on, level) {
 enabled = Boolean(on);
 volume = clamp(level);
 try {
  localStorage.setItem('werk-it-sfx',enabled ? 'on' : 'off');
  localStorage.setItem('werk-it-sfx-volume',String(volume));
 } catch {}
 if (bus) bus.gain.setTargetAtTime(enabled ? volume : 0,context.currentTime,.015);
 if (!playing) return;
 if (enabled && volume > 0) {
  playing.audio.volume = volume;
 } else {
  const {audio} = playing;
  playing = null;
  audio.pause();
  syncMusic();
 }
}

export async function unlockAudio() {
 musicUnlocked = true;
 syncMusic();
 if (!enabled) return;
 try {
  if (!context) {
   const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext;
   if (!AudioContext) return;
   context = new AudioContext();
   bus = context.createGain();
   bus.gain.value = volume;
   bus.connect(context.destination);
  }
  if (context.state === 'suspended') await context.resume();
 } catch {}
}

export function syncAudioVisibility() {
 if (document.hidden && playing) {
  const {audio} = playing;
  playing = null;
  audio.pause();
 }
 syncMusic();
}

function playSynth(name) {
 if (!context || context.state !== 'running' || !bus || !cues[name] || voices >= 12 || context.currentTime - lastCue < .035) return;
 lastCue = context.currentTime;
 let time = context.currentTime + .006;
 for (const [frequency,duration] of cues[name]) {
  if (voices >= 12) break;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = name === 'invalid' ? 'triangle' : 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.001,time);
  gain.gain.exponentialRampToValueAtTime(.19,time + .012);
  gain.gain.exponentialRampToValueAtTime(.001,time + duration);
  oscillator.connect(gain);
  gain.connect(bus);
  voices++;
  oscillator.onended = () => {
   voices--;
   oscillator.disconnect();
   gain.disconnect();
  };
  oscillator.start(time);
  oscillator.stop(time + duration + .01);
  time += duration * .72;
 }
}

export function playCue(name) {
 if (!enabled || volume === 0 || globalThis.document?.hidden) return;
 if (!Object.hasOwn(recordings,name)) {
  playSynth(name);
  return;
 }
 const {src,fallback} = recordings[name];
 const audio = new Audio(src);
 audio.volume = volume;
 playing?.audio.pause();
 const recording = {audio,name};
 playing = recording;
 syncMusic();

 function finish() {
  if (playing !== recording) return false;
  playing = null;
  syncMusic();
  return true;
 }

 function fail() {
  if (finish() && enabled) playSynth(fallback);
 }

 audio.addEventListener('ended',finish,{once:true});
 audio.addEventListener('error',fail,{once:true});
 audio.play().catch(fail);
}
