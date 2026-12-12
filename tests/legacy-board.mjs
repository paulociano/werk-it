// Pre-v8 saves contained only the first seven columns of the original nine rows.
export const legacyBoard=state=>({...state,board:state.board.slice(0,72).filter((_,i)=>i%8!==7)});
