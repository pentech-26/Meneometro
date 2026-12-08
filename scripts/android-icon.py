# Genera el icono adaptativo de Android a partir de assets/icon-only.png,
# con el icono completo llenando la forma (sin el margen extra que añade @capacitor/assets).
# Uso: python3 scripts/android-icon.py   (ejecutar después de npx capacitor-assets generate)
from PIL import Image
ic = Image.open('assets/icon-only.png').convert('RGB')
bg = ic.getpixel((5, 5))
res = 'android/app/src/main/res/'
for d, s in {'mdpi': 108, 'hdpi': 162, 'xhdpi': 216, 'xxhdpi': 324, 'xxxhdpi': 432}.items():
    fg = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    k = round(s * 0.68)  # la zona visible es 72/108 = 0,667 de la capa
    fg.paste(ic.resize((k, k), Image.LANCZOS), ((s - k) // 2, (s - k) // 2))
    fg.save(f'{res}mipmap-{d}/ic_launcher_foreground.png')
    Image.new('RGB', (s, s), bg).save(f'{res}mipmap-{d}/ic_launcher_background.png')
xml = '''<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
'''
for f in ('ic_launcher.xml', 'ic_launcher_round.xml'):
    open(f'{res}mipmap-anydpi-v26/{f}', 'w').write(xml)
print('Icono adaptativo de Android generado')
