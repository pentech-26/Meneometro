// Prepara los archivos de la web en una carpeta:
//   npm run build      -> www/    (lo que Capacitor mete dentro de las apps de iOS y Android)
//   npm run build:web  -> _site/  (lo que se publica en GitHub Pages: juego + privacidad + soporte)
import { rmSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, existsSync, cpSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const WEB = process.argv.includes('--web');
const OUT = WEB ? '_site' : 'www';

const FILES = [
  'index.html', 'manifest.json', 'termometro.png', 'mascara.png',
  'logo.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/fonts.css', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2',
  'fonts/caveat-brush-latin.woff2', 'fonts/caveat-brush-latin-ext.woff2',
];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/fonts`, { recursive: true });
for (const f of FILES) copyFileSync(f, `${OUT}/${f}`);
// Skins del termómetro (dibujo + máscara de cada una)
if (existsSync('skins')) cpSync('skins', `${OUT}/skins`, { recursive: true });

if (WEB) {
  // Páginas legales: la app enlaza a .../Meneometro/privacidad.html; soporte para las fichas de las tiendas
  copyFileSync('docs/privacidad.html', `${OUT}/privacidad.html`);
  copyFileSync('docs/index.html', `${OUT}/soporte.html`);
  writeFileSync(`${OUT}/.nojekyll`, '');
  // Service worker: guarda todo para jugar sin conexión. La versión cambia con el contenido.
  const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
  const files = walk(OUT).map(p => relative(OUT, p).split('\\').join('/'))
    .filter(p => !p.startsWith('.') && !/^(privacidad|soporte)\.html$/.test(p)).sort();
  const hash = createHash('sha256');
  for (const f of files) hash.update(f).update(readFileSync(`${OUT}/${f}`));
  const version = hash.digest('hex').slice(0, 12);
  const precache = ['./', ...files.filter(f => f !== 'index.html')];
  let sw = readFileSync('sw.js', 'utf8');
  if (!sw.includes("const VERSION = 'dev';") || !sw.includes('const FILES = [];')) throw new Error('sw.js no tiene los huecos de VERSION/FILES');
  sw = sw.replace("const VERSION = 'dev';", `const VERSION = '${version}';`)
         .replace('const FILES = [];', `const FILES = ${JSON.stringify(precache)};`);
  writeFileSync(`${OUT}/sw.js`, sw);
  console.log(`_site/ listo: ${files.length} archivos, caché ${version}`);
} else {
  // Solo para versiones de prueba de las apps: RC_TEST_KEY=test_xxx npm run build
  const testKey = process.env.RC_TEST_KEY || '';
  if (testKey) {
    if (!/^test_[A-Za-z0-9]+$/.test(testKey)) throw new Error('RC_TEST_KEY debe ser una clave test_ de RevenueCat');
    const html = readFileSync('www/index.html', 'utf8');
    if (!html.includes("const RC_TEST='';")) throw new Error('No encuentro RC_TEST en index.html');
    writeFileSync('www/index.html', html.replace("const RC_TEST='';", `const RC_TEST='${testKey}';`));
    console.log('Versión de PRUEBA: compras con la Test Store de RevenueCat');
  }
  console.log(`www/ listo con ${FILES.length} archivos`);
}
