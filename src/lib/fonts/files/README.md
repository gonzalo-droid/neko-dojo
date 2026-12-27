Fuentes servidas desde el propio sitio (subconjunto latino, woff2), copiadas de los paquetes `@fontsource`. Todas usan la licencia SIL Open Font License 1.1.

Se incluyen aquí para que el build no dependa de descargar Google Fonts.

Excepción: `archivo-latin-wght-wdth-normal.woff2` e `ibm-plex-mono-latin-*.woff2` salen de los archivos de fuente de la app Cazadores Perú (proyecto HunterXPeru), recortados al subconjunto latino con `fonttools` (Archivo limitado a wght 400–800 y wdth 70–100). También OFL 1.1.

`nunito-latin-800-normal.woff2` (Cozy Gift Drop y BestID) sale de los recursos de fuente de la app BestID, recortado al subconjunto latino con `fonttools`. OFL 1.1.

`gabarito-latin-wght-normal.woff2` (Goals) sale de los recursos de fuente de la app Goals, recortado al subconjunto latino con `hb-subset` sin limitar el eje de peso: limitarlo a 400–800 dañaba el ancho de las letras. OFL 1.1.

Los archivos `*-basic-*` son recortes más chicos para las tarjetas del estudio (`previews.ts`): alfabeto básico, tildes, ñ y signos (`¿¡·—–‘’“”…`), con los pesos que usan las tarjetas. Si el nombre o el lema de una app lleva otra letra, hay que volver a generarlos desde el archivo `latin`:

```bash
pyftsubset poppins-latin-700-normal.woff2 --unicodes="U+20-7E" --text="áéíóúüñÁÉÍÓÚÜÑ¿¡·—–‘’“”…" --no-hinting --flavor=woff2 --output-file=poppins-basic-700-normal.woff2
```

En Playfair y Archivo, antes se limitan los ejes: `fonttools varLib.instancer <archivo> wght=400:700` (y `wdth=100` en Archivo).
