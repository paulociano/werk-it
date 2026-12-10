export const backdrops = Object.freeze({
 coral:Object.freeze({label:'Coral pop'}),
 jade:Object.freeze({label:'Verde-petróleo'}),
 violet:Object.freeze({label:'Roxo camarim'}),
 'neon-pista':Object.freeze({label:'Neon da pista', price:25}),
 'rosa-after':Object.freeze({label:'Rosa do after', price:60}),
 'ouro-estreia':Object.freeze({label:'Ouro da estreia', price:110})
});

export function canUseBackdrop(id, owned = []) {
 return Object.hasOwn(backdrops,id) && (!backdrops[id].price || owned.includes(id));
}

export function backdropSpending(owned = []) {
 if (!Array.isArray(owned) || new Set(owned).size !== owned.length) return null;
 let total = 0;
 for (const id of owned) {
  if (typeof id !== 'string' || !Object.hasOwn(backdrops,id) || !backdrops[id].price) return null;
  total += backdrops[id].price;
 }
 return total;
}

export function buyBackdrop(state, id) {
 const backdrop = typeof id === 'string' && Object.hasOwn(backdrops,id) ? backdrops[id] : null;
 if (!backdrop?.price) return {message:'Esse fundo não está à venda.'};

 const owned = state.ownedBackdrops ?? [];
 if (owned.includes(id)) return {message:'Esse fundo já está na sua coleção.'};
 if (state.coins < backdrop.price) return {message:'Ainda faltam moedas para comprar esse fundo.'};

 return {
  state:{...state, coins:state.coins - backdrop.price, ownedBackdrops:[...owned,id]},
  message:backdrop.label + ' entrou no closet.'
 };
}
