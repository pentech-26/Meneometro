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

## Pack Completo (compra única)

- Gratis: modo clásico y los últimos 3 meneos (los demás se guardan y aparecen al comprar el Pack; aviso de archivo lleno la 1.ª vez y luego cada 5 partidas) del archivo.
- Con el Pack: Modo Duelo (2 a 8 jugadores en el mismo móvil, con ranking) y archivo completo. Lo que llegue después se suma al Pack.
- Compras con [RevenueCat](https://www.revenuecat.com): en `index.html`, rellenar `RC_KEYS` con las claves públicas de iOS y Android. El *entitlement* se llama `pack` y la *offering* actual debe tener un paquete de pago único (1,99 €).
- Mientras `RC_KEYS` esté vacío, el botón de compra avisa de que las compras llegarán pronto. En la web, el Pack remite a la app.

## Skins del termómetro

Lista `SKINS` en `index.html`. Cada skin lleva un dibujo y una máscara (PNG transparentes de 1040 × 2468 px, proporción 520:1234) en `skins/<id>/`, más la zona que se llena (`top` y `bottom`, en % de la altura). La clásica es gratis y las demás van con el Pack. Las marcadas `soon:true` salen como "Próximamente".
