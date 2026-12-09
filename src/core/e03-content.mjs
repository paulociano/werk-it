// E03 content; stable IDs extend E01/E02 without changing previous orders.
const q=(family,level)=>({family,level});
export const e03Orders=[
 {id:"o11",requirements:[q("fashion",3),q("cleaning",2)],coins:25,xp:12,stars:2,title:"Vestígios de paetê"},
 {id:"o12",requirements:[q("cleaning",3)],coins:20,xp:10,stars:1,title:"Cena do crime, mas higienizada"},
 {id:"o13",requirements:[q("fashion",4),q("beauty",2)],coins:35,xp:18,stars:2,title:"Plano B de alta costura"}
];
export const e03Scenes=[
 {id:"s01e03.clue",after:"o11",cost:2,title:"A santa do camarim",lines:[
 "Dália: Sumiu meu figurino. Alguém vai conhecer o significado de salto agulha.",
 "Bia: Antes de convocar o tribunal do glitter, vamos olhar as etiquetas. Essa caixa é do fornecedor.",
 "Davi: Então o crime foi logístico? Minha especialidade é só o desastre emocional.",
 "Bia: A etiqueta está trocada. Não acusa ninguém antes de conferir o recibo."
 ]},
 {id:"s01e03.final",after:"o13",cost:3,title:"O fornecedor tem um nome",lines:[
 "Bia: O figurino foi parar na arara da retirada. Erro de etiqueta, caso encerrado. O plano B também está pronto.",
 "Dália: Graças a Deus. Já estava ensaiando meu número de vingança.",
 "Davi: Agora falta confirmar a entrega. Quem é o contato?",
 "Bruno: Davi? O fornecedor me passou seu número. Posso explicar a troca.",
 "Davi: Meu ex. Claro. Porque uma etiqueta errada não era drama suficiente.",
 "Bia: Respira. É trabalho. E eu não tenho planilha para recaída."
 ]}
];
