// Prepara o site para publicação:
// 1. Gera fotos/fotos.json com todas as imagens da pasta fotos/, por ordem do nome.
// 2. Copia o site para a pasta public/, que é a pasta que o Vercel publica.
// Corre sozinho no Vercel (npm run build) e na publicação do GitHub Pages.
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const pasta = path.join(raiz, 'fotos');
const ext = /\.(jpe?g|png|webp|gif)$/i;
const fotos = fs.readdirSync(pasta)
  .filter(f => ext.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, {numeric: true, sensitivity: 'base'}));

fs.writeFileSync(path.join(pasta, 'fotos.json'), JSON.stringify(fotos, null, 1));
console.log(`${fotos.length} fotos:`, fotos.join(', '));

// Copia tudo o que é do site para public/ (exceto ficheiros de trabalho)
const fora = new Set(['public', 'scripts', 'node_modules', 'package.json', 'package-lock.json', 'README.md', 'vercel.json']);
const saida = path.join(raiz, 'public');
fs.rmSync(saida, {recursive: true, force: true});
fs.mkdirSync(saida);
for (const nome of fs.readdirSync(raiz)) {
  if (fora.has(nome) || nome.startsWith('.')) continue;
  fs.cpSync(path.join(raiz, nome), path.join(saida, nome), {recursive: true});
}
console.log('Site copiado para public/:', fs.readdirSync(saida).join(', '));
