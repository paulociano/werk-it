export const extraCatalog={
  "beauty": [
    {
      "id": "item.beauty.01",
      "family": "beauty",
      "level": 1,
      "name": "Batom Boca de Fofoca",
      "description": "Promete longa duração. O segredo, nem tanto.",
      "sprite": "items/beauty/beauty_01.png",
      "placeholder": false
    },
    {
      "id": "item.beauty.02",
      "family": "beauty",
      "level": 2,
      "name": "Duo Sem Filtro",
      "description": "Para corar de vergonha por escolha própria.",
      "sprite": "items/beauty/beauty_02.png",
      "placeholder": false
    },
    {
      "id": "item.beauty.03",
      "family": "beauty",
      "level": 3,
      "name": "Paleta da Inveja",
      "description": "12 tons de quem não liga, mas liga.",
      "sprite": "items/beauty/beauty_03.png",
      "placeholder": false
    },
    {
      "id": "item.beauty.04",
      "family": "beauty",
      "level": 4,
      "name": "Kit Cara de Pau",
      "description": "Cobertura total para escolhas questionáveis.",
      "sprite": "items/beauty/beauty_04.png",
      "placeholder": false
    },
    {
      "id": "item.beauty.05",
      "family": "beauty",
      "level": 5,
      "name": "Maleta Não Nasci Ontem",
      "description": "Documentos? Não. Evidências de glamour.",
      "sprite": "items/beauty/beauty_05.png",
      "placeholder": false
    },
    {
      "id": "item.beauty.06",
      "family": "beauty",
      "level": 6,
      "name": "Camarim Milagre Imediato",
      "description": "A luz é cara. A autoestima é por conta da casa.",
      "sprite": "items/beauty/beauty_06.png",
      "placeholder": false
    }
  ],
  "fashion": [
    {
      "id": "item.fashion.01",
      "family": "fashion",
      "level": 1,
      "name": "Retalho de Dignidade",
      "description": "Sobrou de um vestido e de três decisões ruins.",
      "sprite": "items/fashion/fashion_01.png",
      "placeholder": false
    },
    {
      "id": "item.fashion.02",
      "family": "fashion",
      "level": 2,
      "name": "Kit Costura e Cala",
      "description": "Fecha a roupa. Fecha a boca, não.",
      "sprite": "items/fashion/fashion_02.png",
      "placeholder": false
    },
    {
      "id": "item.fashion.03",
      "family": "fashion",
      "level": 3,
      "name": "Corset Aperta Mas Não Sufoca",
      "description": "Postura impecável. Boletos intactos.",
      "sprite": "items/fashion/fashion_03.png",
      "placeholder": false
    },
    {
      "id": "item.fashion.04",
      "family": "fashion",
      "level": 4,
      "name": "Figurino Não Vim Brincar",
      "description": "Atenção: entrada dramática inevitável.",
      "sprite": "items/fashion/fashion_04.png",
      "placeholder": false
    },
    {
      "id": "item.fashion.05",
      "family": "fashion",
      "level": 5,
      "name": "Look Causa Constrangimento",
      "description": "O convite dizia esporte fino. Problema deles.",
      "sprite": "items/fashion/fashion_05.png",
      "placeholder": false
    },
    {
      "id": "item.fashion.06",
      "family": "fashion",
      "level": 6,
      "name": "Diva de Utilidade Pública",
      "description": "Aprovado pelo conselho imaginário das gostosas.",
      "sprite": "items/fashion/fashion_06.png",
      "placeholder": false
    }
  ]
};
export const extraGenerators={beauty:{cell:5,name:"Necessaire Sem Juízo",sprite:"generators/gen_beauty.png",placeholder:false},fashion:{cell:6,name:"Baú da Humilhação Chique",sprite:"generators/gen_fashion.png",placeholder:false}};
const q=(family,level)=>({family,level});
export const extraOrders=[{id:"o06",requirements:[q("beauty",2)],coins:10,xp:5,stars:1},{id:"o07",requirements:[q("fashion",2)],coins:10,xp:5,stars:1},{id:"o08",requirements:[q("beauty",3),q("coffee",2)],coins:25,xp:12,stars:2},{id:"o09",requirements:[q("fashion",3),q("cleaning",2)],coins:25,xp:12,stars:2},{id:"o10",requirements:[q("fashion",4)],coins:35,xp:15,stars:3}];
export const extraScenes=[{id:"s01e02.fashion",after:"o06",cost:1,title:"O baú da humilhação chique",lines:["Dália: Cuidado com a cortina. Ela segura a parede.","Davi: E esse baú no meio do palco?","Dália: Meu figurino. Abre pra mim? A unha ainda tá molhada."]},{id:"s01e02.caio",after:"o08",cost:3,title:"Uma notificação inconveniente",lines:["Davi: Uma mensagem no Bateu! Justo agora…","Caio: Você faz foto de perfil?","Davi: Faço. Mas essa aí tá ótima.","Caio: Era uma desculpa pra te chamar pra um café.","Davi: Eu sei. Tava esperando o convite."]},{id:"s01e02.final",after:"o10",cost:5,title:"O figurino desaparecido",lines:["Dália: Davi, o aluguel tá atrasado. Dois meses.","Davi: Amanhã a gente senta e faz as contas.","Dália: Tá. Me passa o vestido?","Davi: O cabide tá vazio.","Dália: Eu pendurei aqui. Quem entrou no camarim?"]}];
export function activateGenerators(s){const board=s.board.slice();if(s.unlockedScenes.includes("s01e01.s05"))board[5]={kind:"generator",family:"beauty"};if(s.unlockedScenes.includes("s01e02.fashion"))board[6]={kind:"generator",family:"fashion"};return {...s,board};}
