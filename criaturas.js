// 1. Banco de Dados dos Regentes dos Meses
export const mesesRegentes = [
  {
    nome: "Janeiro",
    criatura: "Fênix Solar",
    elemento: "Fogo",
    imagem: "assets/janeiro.jpg",
  },
  { 
    nome: "Fevereiro",
    criatura: "Pégaso Lunar",
    elemento: "Astral",
    imagem: "assets/fevereiro.jpg",
  },
  {
    nome: "Março",
    criatura: "Silfo dos Ventos",
    elemento: "Ar",
    imagem: "assets/marco.jpg", 
  },
  {
    nome: "Abril",
    criatura: "Sereia Randy",
    elemento: "Água",
    imagem: "assets/abril.jpg",
  },
  {
    nome: "Maio",
    criatura: "Golem de Pedra",
    elemento: "Terra",
    imagem: "assets/maio.jpg",
  },
  {
    nome: "Junho",
    criatura: "Dragão de Gelo",
    elemento: "Gelo",
    imagem: "assets/junho.jpg",
  },
  {
    nome: "Julho",
    criatura: "Ninfa da Floresta",
    elemento: "Natureza",
    imagem: "assets/julho.jpg",
  },
  {
    nome: "Agosto",
    criatura: "Dríade Macarena",
    elemento: "Natureza",
    imagem: "assets/agosto.jpg",
  },
  {
    nome: "Setembro",
    criatura: "Grifo de Ouro",
    elemento: "Luz",
    imagem: "assets/setembro.jpg",
  },
  {
    nome: "Outubro",
    criatura: "Quimera das Sombras",
    elemento: "Trevas",
    imagem: "assets/outubro.jpg",
  },
  {
    nome: "Novembro",
    criatura: "Grifo Negro",
    elemento: "Metal",
    imagem: "assets/novembro.jpg",
  },
  {
    nome: "Dezembro",
    criatura: "Espírito Mago das Estrelas",
    elemento: "Cosmo",
    imagem: "assets/dezembro.jpg",
  },
];
// 🐾 2. Banco de Dados dos Pets com as suas rimas
export const listaDePets = [
  // Comuns
  {
    nome: "Raposa Vermelha",
    raridade: "Comum",
    poema: "Pelagem de fogo a correr, um segredo vem proteger.",
    imagem: "assets/raposavermelha.jpg",
  },
  {
    nome: "Gato da Noite",
    raridade: "Comum",
    poema: "Olhos que brilham na escuridão, guardam mistérios no coração.",
    imagem: "assets/gato_da_noite.jpg",
  },
  {
    nome: "Libélula de Cristal",
    raridade: "Comum",
    poema: "Asas que brilham sob o luar, o tempo parece parar.",
    imagem: "assets/libelula_cristal.jpg",
  },
  {
    nome: "Sapo Cururu Místico",
    raridade: "Comum",
    poema: "Na beira do caldeirão a coaxar, a boa sorte ele vai chamar.",
    imagem: "assets/sapocururu.jpg",
  },
  {
    nome: "Esquilo",
    raridade: "Comum",
    poema: "Luzes douradas nas patas a carregar, o inverno não vai te assustar.",
    imagem: "assets/esquilo.jpg",
  },
  {
    nome: "Morcego de Orelhas Longas",
    raridade: "Comum",
    poema: "Pequeno abraço de asas de algodão, voando baixo na sua direção.",
    imagem: "assets/morcegoorelhas_grandes.jpg",
  },
  {
    nome: "Furão Sombra",
    raridade: "Comum",
    poema: "Rápido e leve como o vento a passar, um sorriso ele vai te roubar.",
    imagem: "assets/furao_sombra.jpg",
  },
  // Raros
    // 🔮 EXPANSÃO DE ANO NOVO (Descomentar em Janeiro!)
  /*
  {
    nome: "Guardião do Lago",
    raridade: "Raro",
    poema: "Nas águas calmas ele reflete a sua paz, o que passou ficou para trás.",
    imagem: "assets/guardiao_lago.jpg",
  },
  {
    nome: "Rã de Cristal",
    raridade: "Raro",
    poema: "Um salto brilhante sobre a pedra molhada, traz sorte e magia na sua caminhada.",
    imagem: "assets/ra_cristal.jpg",
  },
  */
  {
    nome: "Raposa Branca",
    raridade: "Raro",
    poema: "Passos leves na neve a caçar, o frio do mundo não vai te tocar.",
    imagem: "assets/raposa_abranca.jpg",
  },
  {
    nome: "Coruja Cósmica",
    raridade: "Raro",
    poema: "Penas que guardam o céu estrelado, o universo caminha ao seu lado.",
    imagem: "assets/coruja_cosmica.jpg",
  },
  {
    nome: "Salamandra de Fogo",
    raridade: "Raro",
    poema: "Nas cinzas quentes gosta de brincar, a sua coragem ela vai reacender.",
    imagem: "assets/salamander.jpg",
  },
  {
    nome: "Guardião da Floresta",
    raridade: "Raro",
    poema: "Semblante que brilha, a paz reside na sua trilha.",
    imagem: "assets/elemental_outono.jpg",
  },
  {
    nome: "Mini Gato Feérico",
    raridade: "Raro",
    poema: "No jardim élfico gosta de dormir, nenhum mal vai te atingir.",
    imagem: "assets/mini_gato_feerico.jpg",
  },
  {
    nome: "Dois Filhotes de Dragão",
    raridade: "Raro",
    poema: "Duas lambidas para te dar, o dobro de amor para te curar.",
    imagem: "assets/dois_dragoes.jpg",
  },
  {
    nome: "Monstrinho de Grandes Olhos",
    raridade: "Raro",
    poema: "Ele enxerga além do que se vê, e diz que o amanhã sorri para você.",
    imagem: "assets/monstro_olhos.jpg",
  },
  // Místicos
  // 🔮 EXPANSÃO DE ANO NOVO (Descomentar em Janeiro!)
  /*
  {
    nome: "Filhote de Cerberus",
    raridade: "Místico",
    poema: "Três focinhos farejando a sua jornada, nenhuma sombra te alcança na estrada.",
    imagem: "assets/filhote_cerberus.jpg",
  },
  {
    nome: "Mini Quimera",
    raridade: "Místico",
    poema: "Asas de coragem e coração de leão, três forças unidas na palma da mão.",
    imagem: "assets/mini_quimera.jpg",
    }
  */
  {
    nome: "Gato Mágico",
    raridade: "Místico",
    poema: "Não costumam ronronar, mas só querem seu carinho ganhar.",
    imagem: "assets/gato_magico.jpg",
  },
  {
    nome: "Serpente Branca Sagrada",
    raridade: "Místico",
    poema: "Chama sagrada que corre no chão, traz luz para a sua escuridão.",
    imagem: "assets/serpente_branca_sagrada.jpg",
  },
  {
    nome: "Filhote de Pégaso",
    raridade: "Místico",
    poema: "Um dia as nuvens você vai tocar.",
    imagem: "assets/filhote_pegaso.jpg",
  },
  {
    nome: "Mini Lagarto voador",
    raridade: "Místico",
    poema: "Olhar rápido no silêncio total, mas seu afeto é puro e real.",
    imagem: "assets/mini_lagartovoador.jpg",
  },
  {
    nome: "Tartaruga de Casco de Cristal",
    raridade: "Místico",
    poema: "Passos lentos que carregam o mar, nenhuma pressa vai te alcançar.",
    imagem: "assets/tartaruga_casco_cristal.jpg",
  },
  {
    nome: "Pégaso de Bolso",
    raridade: "Místico",
    poema: "Se o seu dia hoje virou poeira, amanhã você brilha de qualquer maneira.",
    imagem: "assets/pegaso_bolso.jpg",
  },
  {
    nome: "Sonhador",
    raridade: "Místico",
    poema: "Feito de brisa e algodão, faz flutuar leve seu coração.",
    imagem: "assets/sonhador.jpg",
  },
  {
    nome: "Elemental da Natureza",
    raridade: "Místico",
    poema: "Broto de luz, sorte gentil, que teu dia floresça sutil.",
    imagem: "assets/elemental_natureza.jpg",
  },
  {
    nome: "Cervo Mágico",
    raridade: "Místico",
    poema: "Nas florestas místicas gosta de andar, as suas dores ele vai levar.",
    imagem: "assets/cervo_magico.png",
  },
  // Espírito
  {
    nome: "Harley",
    raridade: "Espírito",
    poema: "Confusão e alegria no ar, o caos sagrado veio te saudar!",
    imagem: "assets/harley.jpg",
  },
];