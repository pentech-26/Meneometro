# Meneómetro

Webapp de humor +18 (GitHub Pages) y apps de iOS y Android con [Capacitor](https://capacitorjs.com).

- **La web** sigue siendo `index.html` + imágenes en la raíz, tal cual. GitHub Pages la sirve igual que siempre.
- **Las apps** envuelven esa misma web. `npm run build` copia los archivos de la web a `www/` y `npx cap sync` los mete en `android/` e `ios/`.

## Comandos (en un Mac con Node 24)

```bash
npm ci
npm run android   # abre Android Studio
npm run ios       # abre Xcode
```

## Compilación en la nube

`.github/workflows/apps.yml` compila en cada push: APK de prueba para Android (descargable en la pestaña *Actions*) y comprobación de iOS en el simulador.

## Diferencias de la app frente a la web

- Vibración real con el motor háptico (también en iPhone).
- Récord, archivo y ajustes copiados al almacén nativo, para que iOS no los borre.
- Compartir con el menú nativo del móvil.
- Fuentes incluidas en `fonts/`: funciona sin internet.
