// Prepara o site para publicação:
// 1. Para cada tema do config.js, gera <pasta>/fotos.json com as imagens dessa pasta, por ordem do nome.
// 2. Copia o site para a pasta public/, que é a pasta que o Vercel publica.
// Corre sozinho no Vercel (npm run build) e na publicação do GitHub Pages.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ext = /\.(jpe?g|png|webp|gif)$/i;

// Lê os temas do config.js
const ctx = {window: {}};
try { vm.runInNewContext(fs.readFileSync(path.join(raiz, 'config.js'), 'utf8'), ctx); }
catch (e) { console.error('Erro no config.js:', e.message); process.exit(1); }
let temas = (ctx.window.REVEAL2ME || {}).temas;
if (!Array.isArray(temas) || !temas.length) temas = [{nome: 'Homens', pasta: 'fotos/homens'}, {nome: 'Mulheres', pasta: 'fotos/mulheres'}];

for (const t of temas) {
  const nome = t.nome && typeof t.nome === 'object' ? (t.nome.pt || Object.values(t.nome)[0]) : t.nome;
  const rel = String(t.pasta || 'fotos').replace(/^\/+|\/+$/g, '').replace(/\.\.+/g, '');
  const pasta = path.join(raiz, rel);
  if (!fs.existsSync(pasta)) { console.log(`${nome || rel}: pasta ${rel}/ não existe (0 fotos)`); continue; }
  const fotos = fs.readdirSync(pasta)
    .filter(f => ext.test(f) && fs.statSync(path.join(pasta, f)).isFile())
    .sort((a, b) => a.localeCompare(b, undefined, {numeric: true, sensitivity: 'base'}));
  fs.writeFileSync(path.join(pasta, 'fotos.json'), JSON.stringify(fotos, null, 1));
  console.log(`${nome || rel}: ${fotos.length} fotos em ${rel}/`);
}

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
