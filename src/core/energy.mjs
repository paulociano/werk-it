export const ENERGY_INTERVAL = 120_000;
export const ENERGY_CAP = 100;

// Anchor the unfinished interval, so reopening a save never awards a tick twice.
export function recoverEnergy(state, now) {
 if (state.energy === ENERGY_CAP) {
  if (state.energySince === undefined) return state;
  const next = {...state};
  delete next.energySince;
  return next;
 }
 const since = state.energySince;
 if (since === undefined || since > now) return {...state,energySince:now};
 const ticks = Math.floor((now - since) / ENERGY_INTERVAL);
 if (!ticks) return state;
 const next = {...state,energy:Math.min(ENERGY_CAP,state.energy + ticks)};
 if (next.energy === ENERGY_CAP) delete next.energySince;
 else next.energySince = since + ticks * ENERGY_INTERVAL;
 return next;
}

export function energyCountdown(state, now) {
 if (state.energy === ENERGY_CAP) return '';
 const seconds = Math.ceil((ENERGY_INTERVAL - (now - state.energySince)) / 1000);
 return '+1 em ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0');
}
