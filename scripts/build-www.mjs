// Copia la web (los archivos de la raíz que sirve GitHub Pages) a www/,
// que es la carpeta que Capacitor mete dentro de las apps de iOS y Android.
import { rmSync, mkdirSync, copyFileSync } from 'node:fs';

const FILES = [
  'index.html', 'manifest.json', 'termometro.png', 'mascara.png',
  'logo.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/fonts.css', 'fonts/fredoka-latin.woff2', 'fonts/fredoka-latin-ext.woff2',
  'fonts/caveat-brush-latin.woff2', 'fonts/caveat-brush-latin-ext.woff2',
];

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
for (const f of FILES) copyFileSync(f, `www/${f}`);
console.log(`www/ listo con ${FILES.length} archivos`);
