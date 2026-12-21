// =====================================================================
//  Reveal2Me: ficheiro de controlo
//  Altera os valores abaixo e guarda. O site lê este ficheiro ao abrir.
//  Atenção à pontuação: texto entre aspas, vírgula no fim de cada linha.
// =====================================================================
//
//  Bonecos disponíveis (usa o código da esquerda nas listas):
//
//    coracao    Coração          estrela    Estrela
//    carro      Carro            bomba      Bomba
//    foguete    Foguete          raio       Raio
//    gato       Gato             fantasma   Fantasma
//    pato       Patinho          cacto      Cacto
//    batom      Batom            malagueta  Malagueta
//    abelha     Abelha           caveira    Caveira
//
//    Picantes (desenhos cartoon): penis, vagina, rabo, mamas
//
//  Qualquer boneco pode ser usado pelo jogador ou pelo inimigo.
// =====================================================================

window.REVEAL2ME = {

  // Repositório no GitHub (dono/nome). Usado como plano B para descobrir as fotos
  // se a lista fotos.json de um tema não tiver sido gerada. Só funciona com repositório público.
  repositorioGitHub: "arbmbrbm/reveal2me",

  // Temas que o jogador escolhe antes dos níveis. Cada tema tem a sua pasta de fotos.
  // Para acrescentar um tema, copia uma linha e muda o id, o nome e a pasta.
  // Um tema sem fotos aparece como "Em breve".
  temas: [
    { id: "homens",   nome: "Homens",   pasta: "fotos/homens" },
    { id: "mulheres", nome: "Mulheres", pasta: "fotos/mulheres" },
  ],

  // Email de contacto mostrado no ecrã inicial (deixa "" para esconder a caixa de contacto)
  emailContacto: "geral@reveal2me.online",

  // Frase por baixo do título, no ecrã inicial
  subtitulo: "Revela a imagem, descobre quem está por baixo. Uma foto por nível.",

  // Vidas em cada nível
  vidas: 3,

  // Percentagem da foto a revelar (igual em todos os níveis)
  objetivo: 80,

  // Dificuldade: [primeiro nível, último nível]. Os níveis do meio sobem por degraus.
  dificuldade: {
    inimigos:   [1, 4],   // quantos inimigos andam dentro da parte por revelar
    diabinhos:  [0, 2],   // quantos diabinhos andam pelo contorno
    velocidade: [7, 14],  // velocidade dos inimigos (o jogador anda a 14)
  },

  // true: quem joga pode escolher os bonecos no botão "Personagens"
  // false: usa sempre os bonecos indicados em "escolhido"
  deixarEscolherNoJogo: true,

  jogador: {
    escolhido: "coracao",
    // Bonecos que aparecem na escolha do jogador. Apaga um para o retirar.
    opcoes: [
      "coracao", "carro", "foguete", "gato", "pato", "batom", "abelha",
      // picantes: apaga esta linha para os retirar
      "penis", "vagina", "rabo", "mamas",
    ],
  },

  inimigo: {
    escolhido: "estrela",
    // Bonecos que aparecem na escolha do inimigo. Apaga um para o retirar.
    opcoes: [
      "estrela", "bomba", "raio", "fantasma", "cacto", "malagueta", "caveira",
      // picantes: apaga esta linha para os retirar
      "penis", "vagina", "rabo", "mamas",
    ],
  },
};
