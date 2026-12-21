# Reveal2Me

Jogo para telemóvel ao estilo de Qix/Xonix: corta a capa azul para revelar a foto que está por baixo. Cada foto é um nível.

## Temas, fotos e níveis

- Antes dos níveis, o jogador escolhe o tema. Os temas estão no `config.js` (`temas`), cada um com a sua pasta:
  - **Homens** → `fotos/homens/`
  - **Mulheres** → `fotos/mulheres/`
- Todas as imagens (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`) da pasta de um tema entram nesse tema. **Número de níveis = número de fotos.** Um tema sem fotos aparece como «Em breve».
- A ordem dos níveis é a ordem dos nomes dos ficheiros (`foto-01.jpg`, `foto-02.jpg`, …, `foto-10.jpg` vem depois de `foto-09.jpg`).
- **Adicionar fotos:** no GitHub, abre a pasta do tema → *Add file* → *Upload files*. Para criar a pasta `fotos/mulheres`, abre `fotos/`, faz *Upload files* e arrasta uma pasta chamada `mulheres` com as fotos lá dentro.
- **Retirar uma foto:** apaga o ficheiro.
- Cada alteração volta a publicar o site sozinha em 1 a 2 minutos.
- O progresso fica guardado no telemóvel de quem joga, por tema e pelo nome de cada foto.

## Configuração: `config.js`

O ficheiro `config.js` é o ficheiro de controlo. Lá podes mudar:

- `temas`: os temas a escolher, com o nome e a pasta das fotos de cada um.
- `subtitulo`: a frase por baixo do título.
- `emailContacto`: email mostrado na caixa «Fala connosco» do ecrã inicial (vazio esconde a caixa).
- `vidas`: vidas por nível.
- `objetivo`: percentagem a revelar, igual em todos os níveis (80).
- `dificuldade`: número de inimigos, de diabinhos e velocidade no primeiro e no último nível. Os níveis do meio sobem por degraus.
- `deixarEscolherNoJogo`: `true` mostra o botão *Personagens*; `false` usa sempre os bonecos escolhidos no ficheiro.
- `jogador.escolhido` / `inimigo.escolhido`: boneco por defeito.
- `jogador.opcoes` / `inimigo.opcoes`: lista de bonecos que aparecem para escolher. Apaga um código para o retirar. Os quatro picantes estão numa linha à parte, fácil de apagar.

Bonecos disponíveis: `coracao`, `carro`, `foguete`, `gato`, `pato`, `batom`, `abelha`, `estrela`, `bomba`, `raio`, `fantasma`, `cacto`, `malagueta`, `caveira` e os picantes `penis`, `vagina`, `rabo`, `mamas`. Qualquer um serve para jogador ou inimigo.

## Regras do jogo

- O jogador anda só pelo contorno da parte por revelar. Ao entrar na parte por revelar deixa um rasto; ao voltar ao contorno, o corte fecha.
- Se o corte deixar inimigos dos dois lados, a zona mais pequena é revelada e os inimigos que lá estão são eliminados.
- Perde-se uma vida se um inimigo tocar no rasto ou no jogador enquanto corta, se o jogador tocar no próprio rasto, ou se um diabinho (a partir de meio do jogo) o apanhar no contorno. O jogo pausa e mostra a mensagem.

## Publicação no Vercel

1. Em *Settings → Build and Deployment* do projeto no Vercel: **Framework Preset: Other**, **Build Command: `npm run build`** (ou deixa o valor por defeito, que usa o `package.json`), **Output Directory** vazio.
2. Cada alteração no GitHub (adicionar ou apagar fotos, mudar o `config.js`) publica o site de novo. O build corre `scripts/gerar-fotos.js`, que cria a lista `fotos.json` dentro da pasta de cada tema e copia o site para a pasta `public/`, que é a que o Vercel publica.
3. Plano B: se a lista não existir, o jogo pergunta ao GitHub (repositório indicado em `repositorioGitHub` no `config.js`) que fotos estão na pasta. Só funciona se o repositório for público.

O fluxo `.github/workflows/publicar.yml` serve apenas para publicar no GitHub Pages, se um dia quiseres. Só corre quando o lanças à mão.

## Testar no computador

```
python3 -m http.server
```

Abre `http://localhost:8000`. Para gerar a lista de fotos localmente, corre `node scripts/gerar-fotos.js` (cria o `fotos.json` de cada tema).
