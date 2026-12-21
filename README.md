# Reveal2Me

Jogo para telemóvel ao estilo de Qix/Xonix: corta a capa azul para revelar a foto que está por baixo. Cada foto é um nível.

## Fotos e níveis

- Todas as imagens da pasta `fotos/` (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`) entram no jogo. **Número de níveis = número de fotos.**
- A ordem dos níveis é a ordem dos nomes dos ficheiros (`foto-01.jpg`, `foto-02.jpg`, …, `foto-10.jpg` vem depois de `foto-09.jpg`).
- **Adicionar uma foto:** carrega o ficheiro para a pasta `fotos/` (no GitHub: abre a pasta → *Add file* → *Upload files*). Para pôr no fim, dá-lhe um número seguinte, por exemplo `foto-13.jpg`.
- **Retirar uma foto:** apaga o ficheiro da pasta `fotos/`.
- Depois de cada alteração, o site volta a ser publicado sozinho em 1 a 2 minutos.
- A dificuldade distribui-se pelos níveis que existirem: o primeiro é sempre o mais fácil (1 estrela, 70%) e o último o mais difícil (4 estrelas, 2 bonecos na zona revelada, 80%).
- O progresso fica guardado no telemóvel de quem joga, pelo nome de cada foto. Fotos já reveladas continuam reveladas mesmo que se acrescentem ou retirem outras. Se mudares o nome de uma foto, ela conta como nova.

## Publicação (uma única vez)

1. No repositório: *Settings* → *Pages* → em *Build and deployment*, escolhe **Source: GitHub Actions**.
2. Faz qualquer alteração no ramo `main` (ou corre o fluxo *Publicar site* em *Actions*).
3. O site fica em `https://arbmbrbm.github.io/reveal2me/`.

Se preferires *Deploy from a branch*, o jogo também funciona: sem o ficheiro `fotos.json`, pergunta ao GitHub que fotos existem na pasta.

## Testar no computador

```
python3 -m http.server
```

Abre `http://localhost:8000`. Para gerar a lista de fotos localmente, corre o bloco Python que está em `.github/workflows/publicar.yml` (cria `fotos/fotos.json`).
