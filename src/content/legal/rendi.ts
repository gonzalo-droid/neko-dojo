import type { Locale } from "@/i18n/config";
import { CONTACT_EMAIL } from "@/content/site";
import type { LegalDoc } from "./types";

/*
 * Rendi documents (Nekodojo). The privacy policy is the text of the app repo (docs/privacidad/politica-es.md
 * and policy-en.md, as of 2026-12-23): change it there and here together.
 * The app opens both pages in a WebView without JavaScript. If the app changes its data, Firebase, RevenueCat
 * or Premium, update this file and the dates in src/content/apps.ts.
 */

const GOOGLE_API_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const GOOGLE_PERMISSIONS = "https://myaccount.google.com/permissions";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy";
const GOOGLE_PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";
const GOOGLE_RETENTION = "https://policies.google.com/technologies/retention";
const VERCEL_PRIVACY = "https://vercel.com/legal/privacy-notice";

const contactEs = { list: [`Correo electrónico: ${CONTACT_EMAIL}`, "Responsable: Nekodojo", "Aplicación: Rendi (Android e iOS)"] };
const contactEn = { list: [`Email: ${CONTACT_EMAIL}`, "Controller: Nekodojo", "App: Rendi (Android and iOS)"] };

const privacyEs: LegalDoc = {
  intro: ["Rendi muestra en tu teléfono las estadísticas de tu cuenta de AdMob. Tus reportes no pasan por servidores nuestros: van directo de Google a tu teléfono."],
  sections: [
    {
      heading: "1. Tus datos de AdMob",
      blocks: [
        {
          list: [
            "Entras con tu cuenta de Google y nos das un permiso de solo lectura para los reportes de AdMob (admob.report) y para la lista de tus apps (admob.readonly), que Rendi usa solo para mostrar todas tus apps, también las que aún no ganan, con el ícono y el enlace de cada una en su tienda. Rendi no puede cambiar nada en tu cuenta.",
            "Para mostrar el ícono de cada app, Rendi consulta su ficha pública en App Store o Google Play con el número o el paquete de la app. A las tiendas no les llega nada de tu cuenta de AdMob ni de tus reportes, pero, como en cualquier consulta por internet, ven la dirección IP de tu teléfono junto con esos números o paquetes.",
            "Los reportes se guardan solo en tu teléfono, para que la app abra rápido y funcione sin conexión. Nadie más los recibe, tampoco nosotros.",
            "La sesión queda guardada en tu teléfono, con el ID, el nombre y el correo de la cuenta que elegiste, que se muestran en Ajustes. Se borran al cerrar sesión. Nunca vemos tu contraseña.",
          ],
        },
        `El uso que hace Rendi de la información recibida de las API de Google cumple la Política de datos del usuario de los servicios de API de Google, incluidos los requisitos de uso limitado: ${GOOGLE_API_POLICY}`,
      ],
    },
    {
      heading: "2. Datos de uso y errores",
      blocks: [
        "Usamos Firebase Analytics y Firebase Crashlytics, de Google, para saber qué pantallas se usan y qué errores ocurren. Reciben:",
        {
          list: [
            "Las pantallas que abres y algunas acciones, como conectar tu cuenta o ver tu reporte, y cuánto dura cada sesión.",
            "Si compras Premium, el plan y el precio.",
            "Los errores de la app.",
            "El modelo del teléfono, la versión del sistema y el idioma.",
            "Tu ubicación aproximada, como el país o la ciudad, que Google deduce de la conexión. Rendi no pide permiso de ubicación.",
            "Un identificador que Firebase inventa para cada instalación.",
          ],
        },
        "Nunca incluyen tus ganancias, los nombres de tus apps ni tus identificadores de AdMob. En Android, Firebase no recoge el identificador de publicidad; en iPhone puede hacerlo, solo si permites el rastreo cuando la app lo pide.",
        "Con el mismo identificador, Firebase Remote Config, también de Google, nos deja ajustar desde qué caída te avisa la app.",
        "En el Espacio Económico Europeo, el Reino Unido y Suiza, Rendi te pregunta al abrirse por primera vez y no envía nada de esto hasta que aceptes. También pregunta en el resto de Europa, y cuando la hora del teléfono no dice en qué lugar está. Para saberlo mira solo la zona horaria del teléfono, que no sale de él.",
        "En los demás países viene encendido. En todos puedes cambiarlo cuando quieras en Ajustes → Compartir datos de uso.",
      ],
    },
    {
      heading: "3. Aviso de actualización",
      blocks: [
        "Cuando la abres o vuelves a ella, la app baja de nuestro sitio, nekodojo.app, un archivo público que dice qué versiones ya no funcionan, para pedirte que actualices. No envía ningún identificador ni nada de tu cuenta o de tus reportes. Como en cualquier consulta por internet, el sitio, alojado en Vercel, ve la dirección IP de tu teléfono. Esto ocurre aunque apagues Compartir datos de uso.",
      ],
    },
    {
      heading: "4. Anuncios en el plan gratis",
      blocks: [
        "Durante la prueba de 7 días y con Premium no hay anuncios. En el plan gratis, Rendi muestra un banner de Google AdMob al pie del Inicio, de Tus apps y del detalle de cada app. Google usa lo que recibe para mostrar y medir anuncios, hacer análisis y prevenir fraudes, también para sus propios fines. Recibe:",
        {
          list: [
            "El identificador de publicidad del teléfono (en iPhone, solo si lo permites cuando la app lo pide).",
            "El modelo del teléfono, la versión del sistema y de la app, el idioma y tu ubicación aproximada, que deduce de la conexión.",
            "Cómo interactúas con el anuncio, por ejemplo si lo tocas.",
            "Los errores y el rendimiento del anuncio, y otros identificadores del dispositivo, de la instalación o, en algunos casos, de las cuentas abiertas en el teléfono.",
          ],
        },
        `No recibe tus reportes, tus ganancias, los nombres de tus apps ni tus identificadores de AdMob. Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, antes del primer anuncio Google te pregunta qué datos acepta usar, y puedes cambiarlo en Ajustes → Privacidad de los anuncios. Más detalles en cómo usa Google la información de las apps que usan sus servicios: ${GOOGLE_PARTNER_SITES}`,
        "Comprar cualquier plan de Premium quita los anuncios.",
      ],
    },
    {
      heading: "5. Compras",
      blocks: [
        "Rendi Premium se paga con Google Play o el App Store: nunca vemos tu tarjeta. RevenueCat, el servicio que usamos para saber si Premium está activo, recibe:",
        {
          list: [
            "Tu historial de compras dentro de Rendi.",
            "Un código hecho a partir del ID de tu cuenta de Google, para que Premium funcione en todos tus teléfonos. No incluye tu nombre ni tu correo. Antes de entrar es un código al azar.",
            "Cuándo abres la pantalla de compra o la de administrar Premium, y qué tocas en ellas.",
            "El modelo del teléfono, la versión del sistema y de la app, el idioma, el país de la tienda y tu ubicación aproximada, que deduce de la conexión.",
          ],
        },
        `No recibe tus reportes ni tus ganancias. Esto se envía aunque apagues Compartir datos de uso: ese interruptor controla solo Firebase. Más detalles en la política de RevenueCat: ${REVENUECAT_PRIVACY}`,
      ],
    },
    {
      heading: "6. Borrar tus datos",
      blocks: [
        "Ajustes → Cerrar sesión elimina del teléfono los reportes y la sesión. Google mantiene el permiso de Rendi, así que puedes volver a entrar sin darlo otra vez.",
        `Ajustes → Borrar mis datos elimina del teléfono los reportes y la sesión, y le pide a Google quitar el permiso de Rendi. Para quitar el permiso hace falta conexión: si no la había, quítalo en tu cuenta de Google: ${GOOGLE_PERMISSIONS}`,
        "Desinstalar la app borra los reportes. En iPhone, borra tus datos antes: el sistema puede conservar la sesión de Google aunque la app ya no esté. Si vuelves a instalar Rendi, la app no la usa: la borra al abrirse y te pide entrar otra vez.",
        `Cerrar sesión no cancela una suscripción: se cancela en Google Play o en el App Store. Para borrar también tu historial de compras en RevenueCat, escríbenos a ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "7. Cuánto tiempo se guardan",
      blocks: [
        {
          list: [
            "En tu teléfono: los reportes y la sesión se guardan hasta que cierres sesión, borres tus datos o desinstales la app, como se explica arriba.",
            "Firebase Analytics: Google guarda los datos ligados al identificador de la instalación durante 2 meses desde la última vez que usas la app. Después solo quedan resúmenes sin ese identificador.",
            "Firebase Crashlytics: Google guarda cada error durante 90 días.",
            "RevenueCat: guarda tu historial de compras mientras Rendi use el servicio, o hasta que nos pidas borrarlo. Google Play y el App Store guardan sus propios registros de compra según sus políticas.",
            `Google AdMob: Google guarda lo que recibe por los anuncios según sus propios plazos: ${GOOGLE_RETENTION}`,
            `Nuestro sitio: Vercel, que lo aloja, guarda la dirección IP según su política: ${VERCEL_PRIVACY}`,
          ],
        },
      ],
    },
    {
      heading: "8. Tus derechos",
      blocks: [
        "Según la Ley 29733 de Protección de Datos Personales del Perú, puedes pedir acceder a tus datos, corregirlos, borrarlos u oponerte a que los usemos. Casi todo vive en tu teléfono y puedes borrarlo tú desde Ajustes. Para lo que guardan Firebase o RevenueCat, escríbenos a " + CONTACT_EMAIL + " y te responderemos en los plazos que fija la ley.",
        "Si no quedas conforme, puedes reclamar ante la Autoridad Nacional de Protección de Datos Personales del Perú o ante la autoridad de protección de datos de tu país.",
      ],
    },
    {
      heading: "9. Menores de edad",
      blocks: ["Rendi es una herramienta para desarrolladores y no está dirigida a menores de 18 años."],
    },
    {
      heading: "10. Cambios y contacto",
      blocks: [
        "Si esta política cambia, publicaremos aquí la nueva versión con su fecha. Para cualquier consulta, escríbenos:",
        contactEs,
        "Rendi no está afiliada a Google ni cuenta con su respaldo. AdMob es una marca de Google LLC.",
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  intro: ["Rendi shows your AdMob statistics on your phone. Your reports don't go through any server of ours: they go straight from Google to your phone."],
  sections: [
    {
      heading: "1. Your AdMob data",
      blocks: [
        {
          list: [
            "You sign in with your Google account and give Rendi read-only access to your AdMob reports (admob.report) and to the list of your apps (admob.readonly), which Rendi uses only to show all your apps, including the ones without earnings yet, with each one's store icon and link. Rendi can't change anything in your account.",
            "To show each app's icon, Rendi looks up its public listing on the App Store or Google Play using the app's store number or package name. The stores receive nothing from your AdMob account or your reports, but, as with any request over the internet, they see your phone's IP address along with those numbers or package names.",
            "Reports are stored only on your phone, so the app opens quickly and works offline. Nobody else receives them, including us.",
            "The session is stored on your phone, with the ID, name and email of the account you chose, which are shown in Settings. They are deleted when you sign out. We never see your password.",
          ],
        },
        `Rendi's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements: ${GOOGLE_API_POLICY}`,
      ],
    },
    {
      heading: "2. Usage data and errors",
      blocks: [
        "We use Firebase Analytics and Firebase Crashlytics, by Google, to learn which screens are used and which errors happen. They receive:",
        {
          list: [
            "The screens you open and some actions, such as connecting your account or seeing your report, and how long each session lasts.",
            "If you buy Premium, the plan and the price.",
            "App errors.",
            "The phone model, system version and language.",
            "Your approximate location, such as country or city, which Google derives from the connection. Rendi doesn't ask for location permission.",
            "An identifier that Firebase creates for each installation.",
          ],
        },
        "They never include your earnings, app names or AdMob identifiers. On Android, Firebase doesn't collect the advertising identifier; on iPhone it may, only if you allow tracking when the app asks.",
        "With the same identifier, Firebase Remote Config, also by Google, lets us adjust how big a drop has to be before the app alerts you.",
        "In the European Economic Area, the United Kingdom and Switzerland, Rendi asks you when it first opens and sends none of this until you accept. It also asks in the rest of Europe, and when the phone's clock settings don't say where it is. To know this it only looks at the phone's time zone, which never leaves the phone.",
        "In other countries it is on by default. Anywhere, you can change it at any time in Settings → Share usage data.",
      ],
    },
    {
      heading: "3. Update notice",
      blocks: [
        "When you open the app or come back to it, it downloads a public file from our site, nekodojo.app, that says which versions no longer work, so it can ask you to update. It sends no identifier and nothing from your account or reports. As with any request over the internet, the site, hosted on Vercel, sees your phone's IP address. This happens even if you turn off Share usage data.",
      ],
    },
    {
      heading: "4. Ads in the free plan",
      blocks: [
        "There are no ads during the 7-day trial or with Premium. In the free plan, Rendi shows a Google AdMob banner at the bottom of Home, Your apps and each app's details. Google uses what it receives to show and measure ads, for analytics and to prevent fraud, also for its own purposes. It receives:",
        {
          list: [
            "The phone's advertising identifier (on iPhone, only if you allow it when the app asks).",
            "The phone model, system and app version, language and your approximate location, which it derives from the connection.",
            "How you interact with the ad, for example whether you tap it.",
            "The ad's errors and performance, and other identifiers of the device, the installation or, in some cases, the accounts signed in on the phone.",
          ],
        },
        `It doesn't receive your reports, earnings, app names or AdMob identifiers. If you're in the European Economic Area, the United Kingdom or Switzerland, Google asks which data you accept before the first ad, and you can change it in Settings → Ad privacy choices. More details in how Google uses information from apps that use its services: ${GOOGLE_PARTNER_SITES}`,
        "Buying any Premium plan removes the ads.",
      ],
    },
    {
      heading: "5. Purchases",
      blocks: [
        "Rendi Premium is paid through Google Play or the App Store: we never see your card. RevenueCat, the service we use to know whether Premium is active, receives:",
        {
          list: [
            "Your purchase history in Rendi.",
            "A code made from your Google account ID, so Premium works on all your phones. It doesn't include your name or email. Before you sign in, it's a random code.",
            "When you open the purchase screen or the one to manage Premium, and what you tap on them.",
            "The phone model, system and app version, language, store country and your approximate location, which it derives from the connection.",
          ],
        },
        `It doesn't receive your reports or earnings. This is sent even if you turn off Share usage data: that switch only controls Firebase. More details in RevenueCat's policy: ${REVENUECAT_PRIVACY}`,
      ],
    },
    {
      heading: "6. Deleting your data",
      blocks: [
        "Settings → Sign out deletes the reports and the session from the phone. Google keeps Rendi's access, so you can sign back in without granting it again.",
        `Settings → Delete my data deletes the reports and the session from the phone, and asks Google to remove Rendi's access. Removing access needs a connection: if there was none, remove it in your Google account: ${GOOGLE_PERMISSIONS}`,
        "Uninstalling the app deletes the reports. On iPhone, delete your data first: the system may keep the Google session even after the app is gone. If you install Rendi again, the app doesn't use it: it deletes it when it opens and asks you to sign in again.",
        `Signing out doesn't cancel a subscription: cancel it in Google Play or the App Store. To also delete your purchase history in RevenueCat, write to us at ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "7. How long data is kept",
      blocks: [
        {
          list: [
            "On your phone: the reports and the session are kept until you sign out, delete your data or uninstall the app, as explained above.",
            "Firebase Analytics: Google keeps the data tied to the installation identifier for 2 months after you last use the app. After that, only summaries without that identifier remain.",
            "Firebase Crashlytics: Google keeps each error for 90 days.",
            "RevenueCat: keeps your purchase history while Rendi uses the service, or until you ask us to delete it. Google Play and the App Store keep their own purchase records under their policies.",
            `Google AdMob: Google keeps what it receives from the ads for the periods it sets: ${GOOGLE_RETENTION}`,
            `Our site: Vercel, which hosts it, keeps the IP address as its policy explains: ${VERCEL_PRIVACY}`,
          ],
        },
      ],
    },
    {
      heading: "8. Your rights",
      blocks: [
        "Under Peru's Personal Data Protection Law (Law 29733), you can ask to access, correct or delete your data, or object to our use of it. Almost everything lives on your phone, and you can delete it yourself from Settings. For what Firebase or RevenueCat keep, write to us at " + CONTACT_EMAIL + " and we'll answer within the time the law sets.",
        "If you're not satisfied, you can file a complaint with Peru's National Personal Data Protection Authority or with the data protection authority in your country.",
      ],
    },
    {
      heading: "9. Children",
      blocks: ["Rendi is a tool for developers and isn't directed at anyone under 18."],
    },
    {
      heading: "10. Changes and contact",
      blocks: [
        "If this policy changes, we'll publish the new version here with its date. For any question, write to us:",
        contactEn,
        "Rendi isn't affiliated with or endorsed by Google. AdMob is a trademark of Google LLC.",
      ],
    },
  ],
};

const termsEs: LegalDoc = {
  intro: ["Estos términos regulan el uso de Rendi, una app de Nekodojo. Al usarla, los aceptas."],
  sections: [
    {
      heading: "1. Qué es Rendi",
      blocks: [
        "Rendi muestra en tu teléfono los reportes de tu cuenta de AdMob: ganancias, eCPM, impresiones y otras métricas, con comparaciones, proyecciones y alertas. Es una herramienta de consulta para quienes monetizan sus apps con AdMob.",
        "Rendi no está afiliada a Google ni cuenta con su respaldo. AdMob es una marca de Google LLC.",
      ],
    },
    {
      heading: "2. Tu cuenta de Google",
      blocks: [
        "Para usar Rendi necesitas una cuenta de AdMob y entrar con tu cuenta de Google. La app pide permisos de solo lectura para los reportes y para la lista de tus apps: no puede cambiar tus anuncios, tus pagos ni tu configuración.",
        `Usa solo cuentas que tengas derecho a consultar. Puedes quitar el permiso cuando quieras desde Ajustes → Borrar mis datos, o en tu cuenta de Google: ${GOOGLE_PERMISSIONS}`,
        "El uso de AdMob se rige por las condiciones de Google, que son independientes de estos términos.",
      ],
    },
    {
      heading: "3. Los montos son estimaciones",
      blocks: [
        "Los datos vienen de AdMob, que informa con unas horas de retraso y puede ajustar las ganancias después. Lo que ves en Rendi puede no coincidir con lo que Google te pague. Las conversiones de moneda también las hace AdMob.",
        "Las proyecciones, las alertas y las explicaciones de por qué cambiaron tus ganancias son cálculos de la app a partir de esos datos. Las alertas pueden llegar tarde o no llegar: dependen de la conexión, de AdMob y del sistema del teléfono.",
        "Nada de lo que muestra Rendi es asesoría financiera, contable ni tributaria. Para cobros, impuestos o decisiones importantes, confirma los montos en tu cuenta de AdMob.",
      ],
    },
    {
      heading: "4. Rendi Premium",
      blocks: [
        "Rendi tiene funciones gratis y otras que requieren Premium, que se compra dentro de la app como suscripción o como pago único. El precio y el periodo se muestran antes de pagar.",
        "La primera vez que entras tienes Premium completo durante 7 días, sin dar una tarjeta: la prueba no se cobra ni se renueva. Al terminar, la app sigue en el plan gratis, que muestra un banner de Google AdMob. Premium no tiene anuncios.",
        {
          list: [
            "Cobro: lo hace Google Play o el App Store con el medio de pago de tu cuenta en esa tienda. Nekodojo no recibe los datos de tu tarjeta.",
            "Renovación: la suscripción se renueva sola al final de cada periodo, hasta que la canceles.",
            "Cancelación: cancélala en las suscripciones de Google Play o del App Store al menos 24 horas antes de que termine el periodo. Conservas Premium hasta esa fecha. Cerrar sesión o desinstalar Rendi no cancela la suscripción.",
            "Pago único: no se renueva y activa las funciones Premium mientras Rendi siga disponible.",
            "Reembolsos: se piden en la tienda donde compraste y siguen sus reglas, sin perjuicio de los derechos que te dé la ley.",
          ],
        },
        "Premium queda asociado a la cuenta de Google con la que entras en Rendi. Las funciones Premium pueden cambiar con el tiempo.",
      ],
    },
    {
      heading: "5. Uso aceptable",
      blocks: ["No uses la app para actividades ilegales, para acceder a cuentas ajenas sin permiso ni para intentar saltarte los límites de Premium o de la API de AdMob."],
    },
    {
      heading: "6. Propiedad intelectual",
      blocks: ["La app, su diseño, sus textos y su código son de Nekodojo, salvo los componentes de terceros, que tienen sus propias licencias. Tus datos siguen siendo tuyos."],
    },
    {
      heading: "7. Garantías y responsabilidad",
      blocks: [
        "La app se ofrece «tal cual». Haremos lo posible por que funcione bien, pero no garantizamos que no tenga interrupciones o errores, ni que AdMob o las tiendas estén siempre disponibles. En la medida que la ley lo permita, Nekodojo no responde por pérdidas derivadas del uso de la app, como ingresos que dejaste de percibir o decisiones tomadas con sus datos.",
      ],
    },
    {
      heading: "8. Privacidad",
      blocks: ["La política de privacidad de Rendi explica qué datos se tratan y cómo borrarlos: https://nekodojo.app/apps/rendi/privacy"],
    },
    {
      heading: "9. Cambios",
      blocks: ["Podemos actualizar estos términos. La versión vigente es la publicada aquí, con su fecha de actualización."],
    },
    { heading: "10. Ley aplicable", blocks: ["Estos términos se rigen por las leyes de la República del Perú."] },
    { heading: "11. Contacto", blocks: ["Para consultas sobre estos términos:", contactEs] },
  ],
};

const termsEn: LegalDoc = {
  intro: ["These terms govern the use of Rendi, a Nekodojo app. By using it, you accept them."],
  sections: [
    {
      heading: "1. What Rendi is",
      blocks: [
        "Rendi shows your AdMob account's reports on your phone: earnings, eCPM, impressions and other metrics, with comparisons, projections and alerts. It is a viewing tool for people who monetize their apps with AdMob.",
        "Rendi isn't affiliated with or endorsed by Google. AdMob is a trademark of Google LLC.",
      ],
    },
    {
      heading: "2. Your Google account",
      blocks: [
        "To use Rendi you need an AdMob account and to sign in with your Google account. The app asks for read-only access to the reports and to the list of your apps: it can't change your ads, your payments or your settings.",
        `Use only accounts you are entitled to view. You can remove access at any time from Settings → Delete my data, or in your Google account: ${GOOGLE_PERMISSIONS}`,
        "Your use of AdMob is governed by Google's terms, which are separate from these.",
      ],
    },
    {
      heading: "3. Amounts are estimates",
      blocks: [
        "The data comes from AdMob, which reports with a few hours of delay and may adjust earnings later. What you see in Rendi may not match what Google pays you. Currency conversions are also done by AdMob.",
        "Projections, alerts and the explanations of why your earnings changed are calculated by the app from that data. Alerts may arrive late or not at all: they depend on the connection, on AdMob and on the phone's system.",
        "Nothing shown in Rendi is financial, accounting or tax advice. For payments, taxes or important decisions, confirm the amounts in your AdMob account.",
      ],
    },
    {
      heading: "4. Rendi Premium",
      blocks: [
        "Rendi has free features and others that require Premium, which is bought in the app as a subscription or a one-time purchase. The price and the period are shown before you pay.",
        "The first time you sign in, you get all of Premium for 7 days, without giving a card: the trial isn't charged and doesn't renew. When it ends, the app continues on the free plan, which shows a Google AdMob banner. Premium has no ads.",
        {
          list: [
            "Payment: charged by Google Play or the App Store to the payment method of your account in that store. Nekodojo doesn't receive your card details.",
            "Renewal: the subscription renews automatically at the end of each period until you cancel it.",
            "Cancellation: cancel it in your Google Play or App Store subscriptions at least 24 hours before the period ends. You keep Premium until that date. Signing out or uninstalling Rendi doesn't cancel the subscription.",
            "One-time purchase: it doesn't renew, and it unlocks the Premium features for as long as Rendi is available.",
            "Refunds: request them from the store where you bought Premium, under its rules, without affecting any rights the law gives you.",
          ],
        },
        "Premium is linked to the Google account you use to sign in to Rendi. Premium features may change over time.",
      ],
    },
    {
      heading: "5. Acceptable use",
      blocks: ["Don't use the app for illegal activities, to access other people's accounts without permission, or to try to get around the limits of Premium or the AdMob API."],
    },
    {
      heading: "6. Intellectual property",
      blocks: ["The app, its design, its texts and its code belong to Nekodojo, except for third-party components, which have their own licenses. Your data remains yours."],
    },
    {
      heading: "7. Warranties and liability",
      blocks: [
        "The app is provided \"as is\". We'll do our best to keep it working well, but we don't guarantee it will be free of interruptions or errors, or that AdMob or the stores will always be available. To the extent the law allows, Nekodojo isn't liable for losses arising from using the app, such as lost revenue or decisions made with its data.",
      ],
    },
    {
      heading: "8. Privacy",
      blocks: ["Rendi's privacy policy explains what data is handled and how to delete it: https://nekodojo.app/en/apps/rendi/privacy"],
    },
    {
      heading: "9. Changes",
      blocks: ["We may update these terms. The current version is the one published here, with its update date."],
    },
    { heading: "10. Governing law", blocks: ["These terms are governed by the laws of the Republic of Peru."] },
    { heading: "11. Contact", blocks: ["For questions about these terms:", contactEn] },
  ],
};

export const rendiLegal: Record<"privacy" | "terms", Record<Locale, LegalDoc>> = {
  privacy: { es: privacyEs, en: privacyEn },
  terms: { es: termsEs, en: termsEn },
};
