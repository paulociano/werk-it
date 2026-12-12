// Separate from story orders so the finale stays complete throughout the encore.
function request(id, title, first, second) {
 return {id, title, coins:15, stars:0, xp:0, optional:true,
  requirements:[first,second].map(family => ({family,level:2}))};
}

export const encore = [
 request('bis01','Café pra faxina','coffee','cleaning'),
 request('bis02','Retoque no camarim','beauty','wigs'),
 request('bis03','Look da pista','fashion','cruising'),
 request('bis04','Brinde com surpresa','drinks','toys')
];

export function nextEncore(state) {
 return state.unlockedScenes.includes('s01e10.final') ? encore[state.encoreCount ?? 0] : undefined;
}

export function encoreEarnings(state) {
 if (state.encoreCount === undefined) return 0;
 const count = state.encoreCount;
 if (!Number.isInteger(count) || count < 1 || count > encore.length ||
     !state.unlockedScenes.includes('s01e10.final')) return null;
 return encore.slice(0,count).reduce((sum,order) => sum + order.coins,0);
}
