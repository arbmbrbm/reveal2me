// Gera fotos/fotos.json com todas as imagens da pasta fotos/, por ordem do nome.
// Corre sozinho no Vercel (npm run build) e na publicação do GitHub Pages.
const fs = require('fs');
const path = require('path');

const pasta = path.join(__dirname, '..', 'fotos');
const ext = /\.(jpe?g|png|webp|gif)$/i;
const fotos = fs.readdirSync(pasta)
  .filter(f => ext.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, {numeric: true, sensitivity: 'base'}));

fs.writeFileSync(path.join(pasta, 'fotos.json'), JSON.stringify(fotos, null, 1));
console.log(`${fotos.length} fotos:`, fotos.join(', '));
