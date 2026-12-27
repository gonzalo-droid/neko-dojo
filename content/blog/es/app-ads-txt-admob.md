# app-ads.txt: qué es y cómo configurarlo para AdMob

Wenas wenas. Si tienes una app con anuncios de AdMob, tarde o temprano te va a pedir un archivo llamado `app-ads.txt`. Puede tener una sola línea y se sube rápido, pero a mí una app de iPhone me salió sin verificar aunque **el archivo estaba bien**. Aquí cuento qué es, cómo se configura en las dos tiendas y qué revisar cuando AdMob dice que no lo encuentra.

## Qué es app-ads.txt

Es un archivo de texto público que pones en tu web para decir **quién puede vender los anuncios de tus apps**. Así, si alguien publica una app falsa que se hace pasar por la tuya, los anunciantes pueden comprobar que esa cuenta no está autorizada. El formato lo definió [IAB Tech Lab](https://iabtechlab.com/ads-txt/), la organización que hace los estándares de publicidad digital, y AdMob lo lee.

Desde enero de 2025, [AdMob pide verificar con este archivo las apps nuevas](https://support.google.com/admob/answer/14538460?hl=es). Mientras no lo hagas, *la app no puede mostrar anuncios con normalidad*.

## Qué lleva adentro

Una línea por cada cuenta que autorizas:

```text
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

| Campo | Qué es |
| --- | --- |
| `google.com` | La empresa que vende los anuncios |
| `pub-0000000000000000` | Tu ID de editor de AdMob |
| `DIRECT` | La cuenta es tuya. Si la maneja otro por ti, va `RESELLER` |
| `f08c47fec0942fa0` | El código que identifica a Google. Es igual para todos |

**Cópiala de AdMob**, en *Aplicaciones → app-ads.txt → Cómo configurar app-ads.txt*, porque ahí ya viene con tu ID.

## Cómo configurarlo paso a paso

**1. Sube el archivo a la raíz de tu dominio.** Tiene que abrir en `https://tudominio.com/app-ads.txt`, sin carpetas en medio. Esta web está hecha con Next.js, así que me bastó con dejarlo en `public/app-ads.txt`.

Si tu web redirige según el idioma, como esta, revisa que el archivo quede fuera de esa regla. En mi `proxy.ts` se salta todo lo que lleve un punto en el nombre:

```ts
export const config = {
  matcher: ["/((?!_next|api|.*opengraph-image|.*\\..*).*)"],
};
```

**2. Comprueba que responde.** Debe devolver un `200` y mostrar tu línea:

```bash
curl -i https://nekodojo.app/app-ads.txt
```

**3. Pon tu web en la ficha de la app.** AdMob no te pregunta el dominio: lo saca de la tienda. El campo cambia según cuál sea:

| Tienda | Campo | Cuándo se puede cambiar |
| --- | --- | --- |
| Google Play | Sitio web, en *Configuración de la tienda → Datos de contacto* | Cuando quieras |
| App Store | *URL de marketing* | Al publicar una versión nueva |

Basta con el dominio, por ejemplo `https://nekodojo.app`.

**4. Pide la verificación.** En AdMob, entra a la configuración de la app, toca *Verificar aplicación* y luego *Buscar actualizaciones*. Google dice que puede tardar [hasta 24 horas](https://support.google.com/admob/answer/9363762?hl=es) en leer el archivo.

![AdMob lee la ficha de la tienda, saca de ahí el dominio de la web y busca app-ads.txt en la raíz](/blog/app-ads-txt-admob-recorrido.webp)

## Lo que me pasó con MTCQuiz

En noviembre publiqué [MTCQuiz](/apps/mtcquiz) para iPhone y AdMob me mostró este mensaje: *"No se encontró ningún archivo app-ads.txt"*. Abrí el archivo en el navegador y ahí estaba, con mi ID correcto.

El problema estaba en la ficha. En la primera versión yo había llenado la URL de soporte y dejé vacía **la URL de marketing, que es la que lee AdMob**. La puse en la versión 1.0.1, pero un día después AdMob seguía con el mismo aviso, y la fecha del último rastreo aparecía vacía. Todavía no había vuelto a leer la tienda. Cuando por fin la leyó, la verificó, y así sigue hoy.

Para no esperar a ciegas, puedes preguntarle a Apple qué web tiene tu app. Cambia el número por el ID de la tuya:

```bash
curl -s "https://itunes.apple.com/lookup?id=6800840447&country=pe" | grep -o '"sellerUrl":"[^"]*"'
```

Si ahí sale tu dominio y el archivo responde, ya hiciste tu parte. AdMob puede tardar [hasta 7 días](https://support.google.com/admob/answer/9776740?hl=es) en notar un cambio de web.

## Si cambias de dominio

Antes usaba el dominio de mi portafolio para mis apps y ahora sus fichas apuntan a `nekodojo.app`. Cuando hice el cambio, [AnimeQuote](/apps/animequote) para iPhone seguía verificada con el dominio viejo. Si lo hubiera apagado ese día, AdMob se quedaba sin archivo que leer.

La [especificación](https://github.com/InteractiveAdvertisingBureau/Supply-Chain-Validation/blob/main/app-ads.txt.md) recomienda **dejar el archivo en los dos dominios durante un buen tiempo**, y así lo tengo hasta hoy.

## Qué revisar si no te verifica

1. El archivo abre en la raíz del dominio y responde `200`.
2. El `pub-` del archivo es el de la cuenta de AdMob que usa la app.
3. La ficha pública de la tienda muestra tu web. En App Store, pon la misma en todos los idiomas, porque AdMob se queda con la última que leyó.
4. Ya pasaron 24 horas, o 7 días si cambiaste la web de la ficha.
5. La app pidió algún anuncio en los últimos 7 días. Si no, puede que ni salga en la lista de AdMob.

*Y si encuentras una línea que no reconoces, averigua de quién es antes de borrarla.* Un mismo archivo puede autorizar varias cuentas, y el mío tiene dos.

Si tu app todavía no sale, empieza hoy por el archivo y por el campo de la web. Así, cuando la publiques, AdMob ya tiene qué leer.
