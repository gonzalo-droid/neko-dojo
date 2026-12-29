# Nekodojo

Web del estudio Nekodojo: presenta sus apps, cada una con su landing, enlaces de descarga, soporte y documentos legales, en español e inglés.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · listo para Vercel · contenido en archivos, sin CMS.

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # comprobación de tipos
npm run lint
npm run build      # compilación de producción
```

Opcional: copia `.env.example` a `.env.local`. Sin variables, el sitio funciona y los formularios quedan en modo demostración.

## Publicar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project**, importa el repositorio. Vercel detecta Next.js; no hay que cambiar nada del build.
3. La URL pública (canonical, hreflang, sitemap) sale sola del dominio de producción que Vercel expone en el build (`VERCEL_PROJECT_PRODUCTION_URL`): hoy `nekodojo.app`. Solo define `NEXT_PUBLIC_SITE_URL` si quieres forzar otra.
4. El dominio `nekodojo.app` (y `www.nekodojo.app`) ya está añadido en **Settings → Domains**.

Indexación: `robots.txt` solo permite indexar cuando `VERCEL_ENV=production`. Las vistas previas y los builds locales quedan fuera de los buscadores.

## Rutas

Las rutas están siempre en inglés. El español (idioma principal) no lleva prefijo; el inglés usa `/en`:

```
/                        /en
/apps                    /en/apps
/studio                  /en/studio
/support                 /en/support
/legal                   /en/legal
/apps/[app]              /en/apps/[app]        (animequote, mtcquiz, apruebasucamec, anki-dojo, goals, subtrack, cozygiftdrop, bestid, rendi)
/apps/[app]/privacy      /en/apps/[app]/privacy
/apps/[app]/terms        /en/apps/[app]/terms
/apps/[app]/support      /en/apps/[app]/support
/apps/[app]/download     /en/apps/[app]/download   (peruxhunter, mtcquiz, cozygiftdrop, animequote, apruebasucamec, subtrack, bestid; redirige a la tienda)
```

- Internamente el español vive en `src/app/[locale]` con `locale = es`; `src/proxy.ts` lo sirve sin prefijo. Una URL con `/es/...` redirige a la versión sin prefijo.
- Sin elección guardada, manda el idioma del navegador (`Accept-Language`): si prefiere inglés, se redirige a `/en/...`; si prefiere español u otro idioma, ve español. Solo el selector guarda la elección, en la cookie `locale-choice`; abrir un enlace `/en/...` no la cambia.
- El selector de idioma muestra siempre `ES EN`, con el idioma actual relleno, y conserva la página.
- Enlace para compartir una app: `/apps/[app]/download` manda el iPhone al App Store y Android a Google Play; en computadora, o si esa tienda aún no tiene enlace en `stores`, abre la página de la app (`src/lib/store-redirect.ts`). Existe para peruxhunter, mtcquiz, cozygiftdrop, animequote, apruebasucamec, subtrack y bestid. El de mtcquiz marca sus instalaciones de Google Play con la campaña `compartir`.
- Instrucciones de borrado de datos con URL estable para las tiendas: `/apps/[app]/support#delete-data`.
- El modo oscuro de AnimeQuote se guarda en la cookie `aq-theme`; el servidor lo aplica desde el primer pintado.

## Estructura

```
src/
  app/[locale]/
    (studio)/        páginas del estudio (inicio, apps, estudio, soporte, legal)
    (apps)/apps/     una carpeta por app: layout (identidad), landing, legal, soporte
    not-found.tsx    404 localizada
  apps/<slug>/       contenido y componentes propios de cada landing
  components/
    studio/          cabecera, pie y tarjetas del estudio
    app/             piezas compartidas por las apps (barra, legal, soporte, tiendas)
    forms/           lista de espera y contacto
    shared/          logo, selector de idioma, FAQ, estado
  content/
    apps.ts          registro de apps: estado, enlaces, FAQ de soporte, legal, novedades
    site.ts          URL, correo, Instagram, TikTok, lema
    legal/           documentos legales (AnimeQuote vigente, borradores del resto)
  i18n/              rutas por idioma y traducciones de la interfaz
  lib/forms/         validación, acciones del servidor y proveedor de formularios
  app/globals.css    temas: un bloque de variables por identidad
```

### Cómo se aíslan las identidades

Cada página vive dentro de un contenedor de tema (`.theme-studio`, `.theme-animequote`, `.theme-mtcquiz`, …). Ese contenedor define sus colores y fuentes como variables (`--app-*`), y las utilidades (`bg-canvas`, `text-ink`, `font-display`…) las leen. El estudio no impone nada a las apps: cada una tiene su bloque en `globals.css`, sus fuentes en su propio `layout.tsx` y su composición en `src/apps/<slug>/`. Para añadir una app nueva, copia la carpeta de una existente y añade su bloque de tema.

Al abrir una app desde el inicio, su tarjeta crece hasta convertirse en la landing, y al volver hace el camino inverso. Para que una app nueva lo tenga, pasa a `AppChrome` la propiedad `screen` con la clase de fondo de su primera sección y envuelve el teléfono del hero en `<AppMorph slug={app.slug} part="phone">` (`src/components/shared/AppMorph.tsx`). El movimiento está en `globals.css`, bajo "Opening an app".

## Dónde reemplazar el contenido provisional

| Qué | Dónde |
| --- | --- |
| Estado, enlaces de tienda, resumen, FAQ de soporte, pasos de borrado de datos | `src/content/apps.ts` |
| Icono de una app (ahora es una letra) | `icon` en `src/content/apps.ts` → `{ src: "/apps/<slug>/icon.png" }` |
| Textos de la landing de Anki Dojo (MTCQuiz y Goals ya tienen los reales) | `src/apps/<slug>/content.ts` |
| Mockups conceptuales | En la página de cada app; cámbialos por capturas reales en `public/apps/<slug>/` |
| Documentos legales | `src/content/legal/` — al tener el texto real, pasa la app a `legal: { mode: "live", … }` |
| Novedades del inicio | `news` en `src/content/apps.ts` |
| Logo de Nekodojo (provisional) | `src/components/shared/CatMark.tsx` y `src/app/icon.svg` |
| Imágenes al compartir el estudio y las apps | `npm run og:images` (diseño en `scripts/og-images.mjs`, salida en `public/og/`) |
| Correo, Instagram, TikTok, URL | `src/content/site.ts` |
| Textos del estudio y de la interfaz | `src/i18n/dictionaries/es.ts` y `en.ts` |

Lo provisional está marcado en pantalla ("Contenido provisional", "Mockup conceptual", "Funciones previstas", "Enlace pendiente", "Borrador no vigente") y en el código con `[Pendiente]` / `[Pending]`. Busca esas cadenas para encontrar todo.

## Analítica

Google Analytics, solo si la persona acepta el aviso (`src/components/shared/Consent.tsx`). Eventos propios: `sim_start`, `sim_finish`, `sim_share`, `search`, `app_promo_view`, `store_click`, `web_quiz_click`, `waitlist_join` y `contact_sent`. Nunca envíes nombres, correos ni mensajes en un evento.

## Integraciones pendientes

- **Formularios**: sin `FORMS_PROVIDER` son demostraciones (no envían ni guardan nada, y lo dicen). Para guardarlos en Google Sheets, sigue `docs/forms-sheet/README.md`. La validación corre en el navegador y en el servidor; `npm run test:forms` comprueba que nunca se confirme un registro que no se guardó.
- **Insignias oficiales** de Google Play / App Store para MTCQuiz, Anki Dojo y Goals (AnimeQuote ya usa las suyas).
- **Logo definitivo** de Nekodojo.
- **Icono de ApruebaSUCAMEC**: hoy es la letra "A"; cuando esté el logo, ponlo en `public/apps/apruebasucamec/` y cambia `icon` en `src/content/apps.ts`.

## Puntos a revisar

- **Política de AnimeQuote**: el texto vigente habla de anuncios de AdMob, de "Frases Anime" y solo de Android, mientras la landing dice "sin anuncios intrusivos" y está en iOS. Este sitio es ahora el original (`src/content/legal/animequote.ts`); conviene corregirlo aquí.
- **AnimeQuote sin animequote.app**: desde 2026-11-25 la landing y los legales solo viven aquí, con `canonical` propio. Falta cambiar los enlaces de privacidad en las fichas de las tiendas y en la app. Ver `docs/animequote-migration.md`.
- **Legal de ApruebaSUCAMEC**: este sitio es el original (`src/content/legal/apruebasucamec.ts`); la app abre `/apps/apruebasucamec/privacy` y `/terms` desde Configuraciones. Se redactó contra el código de la app (noviembre de 2026): si cambian los anuncios o los datos que guarda, actualiza el texto y las fechas.
- **Legal de MTCQuiz** (`src/content/legal/mtcquiz.ts`): la política es el original desde 2026-12-01; los términos son copia de gonzalo-lozg.me/apps-docs/mtcquiz. La política dice que Android descarga las preguntas de Firebase Realtime Database, pero la app ya las trae dentro; conviene corregirlo.
- **Legal de Rendi** (`src/content/legal/rendi.ts`): la política es el texto de `docs/privacidad/` del repo de la app; cámbiala en los dos lados. La app abre las dos páginas en un WebView sin JavaScript. Si cambian en la app los datos, los anuncios, Firebase, RevenueCat o Premium, actualiza el texto y las fechas.
- **Legal de Goals** (`src/content/legal/goals.ts`): este sitio es el original; la app abre `/apps/goals/privacy` y `/terms` desde Ajustes y la pantalla de Pro. Se redactó contra el código de Goals 0.1.0 (diciembre de 2026): si cambian los datos, las copias de seguridad o la analítica, actualízalo.
- **Borrador legal** de Anki Dojo: marcado como no vigente, con `noindex` y fuera del sitemap.
- **Nombres**: "MTC" (sigla del ministerio) y "Anki" (marca de Ankitects). MTCQuiz muestra un aviso de no afiliación; Anki Dojo figura como nombre provisional.
- **Rendimiento**: el estudio y las landings de MTCQuiz, Anki Dojo y Goals son estáticas. Solo AnimeQuote se renderiza en cada visita, porque lee la cookie de su modo oscuro en su propio layout. La 404 detecta el idioma desde la URL en el cliente: no leas cabeceras ni cookies en el layout raíz o en `not-found.tsx`, porque eso vuelve dinámico todo el sitio.
- **Contenido provisional**: los textos que empiezan por `[Pendiente]`/`[Pending]` no se muestran; la sección se oculta. Una app publicada con `provisional: true` queda con `noindex` y fuera del sitemap hasta completar su contenido (`isIndexable` en `src/content/apps.ts`).
- **Novedades**: cada entrada de `news` acepta `date: "AAAA-MM"`; ponla solo con la fecha real.
