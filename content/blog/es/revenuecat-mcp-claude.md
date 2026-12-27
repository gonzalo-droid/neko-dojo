# MCP de RevenueCat: cómo lo uso con Claude en mis apps

Wenas wenas. Estoy metiendo suscripciones en dos de mis apps, [AnimeQuote](/apps/animequote) y [Rendi](/apps/rendi), y en las dos uso RevenueCat. Hace unas semanas conecté su MCP a Claude Code y ahora **Claude revisa el panel de RevenueCat por mí**, sin que yo le mande capturas. Aquí cuento qué es cada cosa, cómo se conecta y qué hice con él.

## Qué es RevenueCat

Si quieres cobrar una suscripción en una app, Apple y Google te dan cada uno su propio sistema: StoreKit y Google Play Billing. Son dos códigos distintos, y además alguien tiene que comprobar que la compra es real y saber cuándo se renovó o se canceló.

**RevenueCat se encarga de esa parte**. Pones su SDK en la app, él habla con las tiendas y tú le haces una sola pregunta: *¿este usuario tiene Premium?* En Kotlin, la respuesta cabe en una línea:

```kotlin
val CustomerInfo.hasPremium: Boolean
    get() = entitlements["premium"]?.isActive == true
```

El cobro lo siguen haciendo Apple y Google. RevenueCat **es gratis hasta que tus apps facturan 2,500 dólares al mes**, y desde ahí cobra 1 % ([precios](https://www.revenuecat.com/pricing) al 19 de diciembre de 2026).

Para seguir el resto del post te sirven cuatro palabras de su panel:

| Palabra | Qué es | En AnimeQuote |
| --- | --- | --- |
| *Product* | Lo que se compra en la tienda | `monthly` y `yearly` |
| *Entitlement* | Lo que el usuario desbloquea al pagar | `premium` |
| *Package* | Un plan, con su producto de cada tienda | `$rc_monthly` y `$rc_annual` |
| *Offering* | El grupo de planes que muestras en el paywall | `default` |

![Los productos monthly y yearly forman la offering default, que se ve en el paywall, y los dos desbloquean el entitlement premium](/blog/revenuecat-mcp-claude-catalogo.webp)

## Qué es un MCP

MCP son las siglas de *Model Context Protocol*, un [estándar abierto](https://modelcontextprotocol.io/docs/getting-started/intro) para conectar aplicaciones de IA con sistemas externos. Un servicio publica un servidor MCP con una lista de herramientas, y Claude las usa cuando las necesita. *Es lo mismo que hacen los conectores de Vercel y Supabase que usé para [publicar esta web](/blog/vercel-supabase-claude).*

Se confunde fácil con una skill, pero hacen cosas distintas. **El MCP le da acceso a Claude; la [skill](/blog/skills-claude) le explica los pasos.** El plugin de RevenueCat trae los dos.

## Qué ganas al conectar RevenueCat con Claude

RevenueCat [lanzó su servidor MCP](https://www.revenuecat.com/blog/company/introducing-revenuecat-mcp/) en septiembre de 2025, en beta pública. Con él, Claude puede:

- Ver y crear proyectos, apps, productos, entitlements y offerings.
- Crear un paywall a partir de una descripción.
- Consultar ingresos, cancelaciones y resultados de experimentos.
- Preparar cambios de precio y disponibilidad para App Store Connect y Google Play.

Lo que más me sirve es que **Claude ve el código y el panel en la misma conversación**. Si la app busca un entitlement llamado `premium` y en el panel se llama `Premium`, quien paga no recibe nada. *Ese error no sale al compilar*, y ahora Claude puede comparar los dos lados.

## Cómo conectar el MCP de RevenueCat a Claude Code

Yo usé el plugin oficial, que instala el MCP y las skills juntos. Son dos comandos en la terminal:

```bash
claude plugins marketplace add RevenueCat/ai-toolkit
claude plugins install revenuecat
```

Después falta darle permiso:

1. Abre Claude Code y escribe `/mcp`.
2. Elige el servidor de RevenueCat y la opción de autenticar.
3. Inicia sesión en el navegador y acepta los permisos.

**No hay que copiar ninguna clave.** Para probar que quedó conectado, pídele algo que solo se vea en tu panel:

> Lista mis proyectos de RevenueCat y dime qué apps, entitlements y offerings tiene cada uno. No cambies nada.

Si solo quieres el MCP, sin las skills, se agrega con una línea:

```bash
claude mcp add --transport http revenuecat https://mcp.revenuecat.ai/mcp
```

*¿Usas Claude en la web o en la app de escritorio?* Ahí se agrega como conector personalizado con esa misma dirección. La [guía oficial](https://www.revenuecat.com/docs/tools/mcp/setup) tiene los pasos para cada plan y para otros programas, como Cursor o VS Code.

## Cómo lo usé en AnimeQuote

El proyecto ya lo había creado yo en el panel, con su plan mensual y su plan anual. Apenas le avisé a Claude que ya había autorizado el MCP, se puso a revisarlo. Hizo **ocho consultas en 18 segundos**:

![Las consultas que hizo Claude: proyectos, apps, entitlements, offerings y la clave pública, con lo que encontró en cada una](/blog/revenuecat-mcp-claude-consultas.webp)

De ahí salieron dos cosas. La primera, que tenía **dos proyectos de AnimeQuote**: el bueno y otro vacío, creado unos días antes. *Si hubiera copiado la clave del vacío, la app no habría encontrado ningún plan.* La segunda, que el entitlement se llamaba exactamente `premium`, como lo espera el código, y que tenía los dos planes adentro. Esta es la respuesta, recortada:

```json
{
  "lookup_key": "premium",
  "state": "active",
  "products": [
    { "store_identifier": "monthly", "duration": "P1M" },
    { "store_identifier": "yearly", "duration": "P1Y" }
  ]
}
```

Con eso claro, Claude sacó la clave de prueba por el mismo MCP y la guardó fuera del repositorio.

### Probar compras sin pasar por las tiendas

RevenueCat tiene una [Test Store](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store), una tienda de mentira para probar compras **sin configurar nada en Apple ni en Google**. Con ella probamos cancelar, una compra fallida, una compra válida y restaurar, primero en Android y unos días después en iOS. Al final de cada ronda, Claude volvió a preguntarle al MCP por los clientes y ahí estaba el teléfono de prueba.

La clave de esa tienda empieza con `test_` y **no puede llegar a la versión que publicas**: el SDK cierra la app a propósito si la encuentra ahí. Para no depender de mi memoria, el build de Android falla antes:

```kotlin
val releaseKey = gradleText("QUOTEANIME_REVENUECAT_KEY")
require(!releaseKey.startsWith("test_")) {
    "QUOTEANIME_REVENUECAT_KEY is a Test Store key"
}
```

Premium todavía no está a la venta en AnimeQuote. Me falta crear los productos reales en las dos tiendas, probar la renovación y el vencimiento, y recién ahí publicar.

## Cómo va en Rendi

Rendi es la app en la que estamos trabajando ahora, para ver en el teléfono lo que ganan tus apps con AdMob. Está hecha con [Kotlin Multiplatform](/blog/kotlin-multiplatform), y RevenueCat tiene un SDK para eso, así que **el código de las compras se escribe una vez para Android y iOS**.

Aquí empecé por el otro lado. Claude usó la skill `integrate-revenuecat` del plugin para armar la integración, y la app ya sabe qué hacer sin clave: avisa que todavía no hay compras y sigue funcionando. También cambié una decisión. En AnimeQuote el paywall lo diseñamos nosotros; en Rendi **lo dibuja RevenueCat**, y así puedo cambiar precios y textos sin publicar otra versión.

El catálogo de prueba ya está: un plan mensual, uno anual y uno de por vida, y en los builds de debug **ya se puede comprar sin pagar**. Me falta crear los productos reales en las dos tiendas. Como el plugin está instalado en mi usuario, la misma conexión sirve para los dos proyectos.

Aquí encontré una diferencia con AnimeQuote. En iPhone, el SDK de Kotlin Multiplatform [trae apagado el control](https://github.com/RevenueCat/purchases-kmp/blob/4.6.0/kn-core/build.gradle.kts) que cierra la app si lleva la clave `test_`. *Si esa clave se cuela en la versión publicada, cualquiera podría activar Premium sin pagar.* Por eso, en Rendi, archivar la app para iPhone falla si la encuentra.

## Lo que hay que cuidar

**El MCP también puede escribir.** Claude entra con los permisos de tu cuenta, y eso incluye cambiar un proyecto que ya está vendiendo. Yo hasta ahora solo lo he usado para leer. Si vas a hacer lo mismo, puedes conectarlo con una clave de API v2 de solo lectura:

```bash
claude mcp add --transport http revenuecat https://mcp.revenuecat.ai/mcp \
  --header "Authorization: Bearer TU_CLAVE_DE_SOLO_LECTURA"
```

Otras cosas que aprendí en el camino:

- Pídele que te diga qué va a cambiar antes de cambiarlo, *sobre todo si toca precios*.
- Prueba primero en la Test Store o en un proyecto aparte.
- No pegues claves secretas (`sk_`) en el chat ni las subas al repositorio. La app solo necesita la clave pública.
- Los contratos de pago y las credenciales de App Store Connect y Play Console **los sigues haciendo tú**.

Si ya usas RevenueCat, conéctalo y empieza con la consulta de solo lectura de más arriba. *A mí me bastó para encontrar un proyecto que sobraba.*
