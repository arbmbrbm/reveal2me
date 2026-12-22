// =====================================================================
//  Reveal2Me: ficheiro de controlo
//  O site tem dois idiomas (português e inglês), escolhidos no canto do ecrã inicial.
//  Os textos daqui que aparecem no site têm as duas versões: { pt: "...", en: "..." }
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
  // Para acrescentar um tema, copia uma linha e muda o id, o nome (português e inglês) e a pasta.
  // Um tema sem fotos aparece como "Em breve".
  // maiores18: true -> mostra o aviso de conteúdo explícito e pede o ano de nascimento antes de entrar.
  // esconderSemFotos: true -> o tema só aparece se a pasta existir e tiver fotos
  //   (.jpg, .jpeg, .png, .webp, .gif); sem fotos não aparece nem como "Em breve".
  temas: [
    { id: "homens",   nome: { pt: "Homens",   en: "Men" },   pasta: "fotos/homens" },
    { id: "mulheres", nome: { pt: "Mulheres", en: "Women" }, pasta: "fotos/mulheres" },
    { id: "mais18",   nome: { pt: "+18",      en: "18+" },   pasta: "fotos/mais18", maiores18: true, esconderSemFotos: true },
  ],

  // Estatísticas (Umami): ID do site em cloud.umami.is. Deixa "" para desligar.
  umamiId: "b33fdf6f-787c-49fb-9708-17d06c005b84",
  // Só conta visitas nestes endereços (assim testes e pré-visualizações não contam).
  // Deixa [] para contar em qualquer endereço.
  umamiDominios: ["reveal2me.online", "www.reveal2me.online", "reveal2me.vercel.app"],

  // Email de contacto mostrado no ecrã inicial (deixa "" para esconder a caixa de contacto)
  emailContacto: "geral@reveal2me.online",

  // Frase por baixo do título, no ecrã inicial (em português e em inglês)
  subtitulo: {
    pt: "Revela a imagem, descobre quem está por baixo. Uma foto por nível.",
    en: "Reveal the picture, find out who's underneath. One photo per level.",
  },

  // Vidas de cada tema. Passam de nível para nível (não voltam ao máximo no nível seguinte)
  // e cada tema tem as suas. Sem vidas, o tema recomeça do nível 1 e as fotos voltam a esconder-se.
  vidas: 3,

  // Ganha-se +1 vida a cada X níveis novos completados (até ao máximo de vidas). 0 desliga.
  vidaExtraCadaNiveis: 3,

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
