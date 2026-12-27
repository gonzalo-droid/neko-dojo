---
name: blog-post
description: Crea, reescribe o publica posts del blog de Nekodojo (content/blog) con la voz de Gonzalo. Úsala SIEMPRE que pida "un post", "otro post sobre X", "un artículo para el blog", "reescribe este post", diga "revisa mis notas" sobre un post, o dé el OK para publicar uno, aunque no mencione la skill. No es para carruseles, reels ni textos de redes.
---

# Posts del blog de Nekodojo

Primero se cierra el contenido en español. La versión en inglés, el SEO y el PR empiezan **solo con el OK final de Gonzalo**: si el texto cambia, no hay que rehacerlos.

## 1. Reunir datos reales

- **Su experiencia:** búscala en los repos y sesiones de las apps que mencione (git log, `docs/`, transcripts en `~/.claude/projects`) antes de preguntarle. Distingue lo que se hizo de lo que falta. Pregunta solo lo que no aparezca.
- **Datos externos:** precios, fechas, comandos y funciones se confirman en la fuente oficial. Enlázala y pon la fecha de los precios.
- **No publicar:** claves, IDs de proyecto o de AdMob, correos, ni datos internos de las apps. Si el post revela algo que aún no salió, avísale.
- Lo que no se pudo confirmar se deja fuera o se le pregunta. Nunca se inventa.

Lee uno o dos posts recientes de `content/blog/es/` para tomar el tono.

## 2. Escribir el borrador

Archivo: `content/blog/es/<slug>.md`. Estructura:

1. `# Título`, con la palabra clave.
2. Primer párrafo: **empieza con "Wenas wenas"** y dice qué cuenta el post.
3. Secciones `##` (desde tres aparece el índice lateral): qué es cada cosa, para qué sirve, paso a paso y su caso real.
4. Cierre con algo que el lector pueda hacer.

Si pide un post corto: 350 a 450 palabras, con una sección de definición, una de pasos y su caso real.

Formato:

| Elemento | Uso |
|---|---|
| **Negrita** | La idea o el dato clave, 1 o 2 por sección |
| *Itálica* | Comentarios propios, consejos y apartes |
| `código` | Comandos, archivos, nombres técnicos |
| Bloque de código | Siempre con su lenguaje: `bash`, `kotlin`, `swift`, `ts`, `json` |
| `>` | Frases que el lector puede pedirle a Claude |
| Tabla | Comparaciones o definiciones cortas |

El código sale de sus repos, recortado. Enlaza otros posts (`/blog/<slug>`) y sus apps (`/apps/<slug>`), sin `/es`.

Agrega la entrada en `content/blog/es/_meta.json`: `title`, `description`, `date`, `tags`, `categories` (los IDs están en `src/lib/blog.ts`) e `image`. Sin ella el post no aparece. Título de hasta 60 caracteres (la página agrega " — Nekodojo") y descripción de unos 150.

## 3. Humanizar (obligatorio)

**REQUIRED SUB-SKILL:** invoca `humanizer` con la herramienta Skill y aplícala en modo archivo al `.md` completo. Se repite cada vez que se reescriba una sección, y también con la versión en inglés.

Lo que manda sobre `humanizer` en este blog:

- "Wenas wenas" se queda: es su frase, no un arranque de relleno.
- La negrita y la itálica siguen la tabla de arriba: `humanizer` solo quita la negrita que pase de 2 por sección.
- El español es tuteo peruano, cercano y en primera persona.

Después busca rayas (`grep -n '—\|–' <archivo>`, que no debe encontrar nada) y comprueba que no cambió ningún dato, nombre, comando ni enlace.

## 4. Imágenes

Portada de 900×600 y al menos una imagen dentro del texto que explique algo (un diagrama, una consulta, un flujo). Nada de capturas inventadas: si recrea una conversación, usa las palabras reales.

Parte de [assets/cover.html](assets/cover.html) para la portada y de [assets/inline.html](assets/inline.html) para las del texto. Guarda tu copia en el scratchpad y genera el webp:

```bash
bash .claude/skills/blog-post/assets/render.sh <copia.html> public/blog/<slug>.webp
bash .claude/skills/blog-post/assets/render.sh <copia.html> public/blog/<slug>-<tema>.webp 420 2
```

Los dos últimos valores son el alto, que ajustas al contenido, y la escala (2 en las imágenes del texto, para que se vean nítidas). Usa texto de 22 px o más en las del texto: en el celular se ven a un 40 % de su tamaño. Ponles un `alt` que describa lo que muestran. Mira cada imagen antes de seguir.

## 5. Revisión en local

Arranca el servidor `nekodojo` y abre `http://localhost:3100/es/blog/<slug>` (sin `/es`, un navegador en inglés va a `/en` y da 404). Revisa escritorio y 375 px: imágenes, tablas, código y que los enlaces respondan.

Entrégale el `.md` y las imágenes (con SendUserFile, por si está en el celular), la lista de lo que debe confirmar y lo que no pudiste verificar. Hasta su OK no hay commit, PR, inglés ni SEO.

**"Revisa mis notas":** deja comentarios `<!-- NOTA: ... -->` en el `.md`. Aplica cada uno, bórralo y vuelve al paso 3 con lo que cambió.

## 6. Publicar, solo con su OK final

1. Versión en inglés: `content/blog/en/<slug>.md`, su entrada en `content/blog/en/_meta.json` y las imágenes con texto en `<slug>-en.webp` y `<slug>-<tema>-en.webp`. "Wenas wenas" se deja igual.
2. SEO: revisa que la palabra clave esté en título, slug, descripción y algún `##`, y que los enlaces internos tengan sentido. Si cambia el slug, renombra juntos el `.md`, las imágenes y la entrada.
3. `grep -rn 'NOTA' content/blog` no debe encontrar nada: los comentarios salen en el HTML publicado.
4. `npm run lint`, `npm run typecheck` y `npm run build`.
5. Rama desde `main`, commit con `commit-format`, PR y squash merge. Sin atribución de IA.
6. En producción, comprueba con curl el título, canonical, hreflang, JSON-LD y sitemap en los dos idiomas.
