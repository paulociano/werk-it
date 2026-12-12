// A selected item's next tap takes precedence over the order walkthrough.
export function selectionHint(state, selected, rules) {
 if (!selected) return null;
 const item = state[selected.zone][selected.i];
 if (item?.kind !== 'item') return null;
 const board = index => ({zone:'board',index});
 const empty = state.board.indexOf(null);
 if (selected.zone==='inventory') {
  return empty<0
   ? {message:'Tabuleiro cheio. Toque de novo no item da bolsa para cancelar.',targets:[]}
   : {message:'Toque numa casa vazia para retirar o item da bolsa.',targets:[board(empty)]};
 }
 const match = state.board.findIndex(other => other?.kind==='item' && other.id!==item.id &&
  other.family===item.family && other.level===item.level && item.level<rules.catalog[item.family].length);
 if (match>=0) return {message:'Toque no par destacado para combinar. Toque no item selecionado para cancelar.',targets:[board(match)]};
 const options = [];
 if (empty>=0) options.push('toque numa casa vazia para mover');
 if (state.inventory.includes(null)) options.push('use Guardar');
 return {
  message:options.length ? 'Sem par, '+options.join(' ou ')+'. Toque de novo para cancelar.' :
   'Sem espaço nem par disponível. Toque de novo para cancelar.',
  targets:[]
 };
}
