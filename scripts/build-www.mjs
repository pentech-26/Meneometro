// Copia la web (los archivos de la raíz que sirve GitHub Pages) a www/,
// que es la carpeta que Capacitor mete dentro de las apps de iOS y Android.
import { rmSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, existsSync, cpSync } from 'node:fs';

const FILES = [
  'index.html', 'manifest.json', 'termometro.png', 'mascara.png',
  'logo.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/fonts.css', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2',
  'fonts/caveat-brush-latin.woff2', 'fonts/caveat-brush-latin-ext.woff2',
];

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
for (const f of FILES) copyFileSync(f, `www/${f}`);
// Skins del termómetro (dibujo + máscara de cada una)
if (existsSync('skins')) cpSync('skins', 'www/skins', { recursive: true });
// Solo para versiones de prueba: RC_TEST_KEY=test_xxx npm run build
const testKey = process.env.RC_TEST_KEY || '';
if (testKey) {
  if (!/^test_[A-Za-z0-9]+$/.test(testKey)) throw new Error('RC_TEST_KEY debe ser una clave test_ de RevenueCat');
  const html = readFileSync('www/index.html', 'utf8');
  if (!html.includes("const RC_TEST='';")) throw new Error('No encuentro RC_TEST en index.html');
  writeFileSync('www/index.html', html.replace("const RC_TEST='';", `const RC_TEST='${testKey}';`));
  console.log('Versión de PRUEBA: compras con la Test Store de RevenueCat');
}
console.log(`www/ listo con ${FILES.length} archivos`);
