// Preview assets only. Masters and final artistic approval remain separate.
export const journeyArt = Object.freeze({
 path:'environments/season01_journey_map.png',
 alt:'Diorama de Nova Aurora, com café e apartamentos de Vila Jasmim à esquerda e o Último Salto à direita.'
});
export const activityArt = Object.freeze({
 date:{path:'environments/activity_date_table.png',alt:'Mesa do Café Jasmim com duas xícaras, bolo e cadeiras vazias.'},
 bar:{path:'environments/activity_bar_counter.png',alt:'Balcão verde-petróleo com limões e utensílios do bar.'},
 show:{path:'environments/activity_show_console.png',alt:'Cabine de luz e som com o palco ao fundo.'}
});
export const mapPositions=Object.freeze([[14,75],[37,78],[60,78],[83,75],[83,46],[60,46],[37,46],[14,46],[37,18],[70,18]].map(Object.freeze));
export function previewImage(def,{onload,onfailure}={}) {
 const img=document.createElement('img');
 img.width=768; img.height=512; img.alt=def.alt; img.decoding='async';
 img.onload=()=>onload?.(img); img.onerror=()=>{
  img.onerror=()=>onfailure?.(img);
  img.src='../public/assets/'+def.path;
 };
 img.src='../public/assets/'+def.path.replace('.png','.webp');
 return img;
}
