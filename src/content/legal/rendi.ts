import type { Locale } from "@/i18n/config";
import { CONTACT_EMAIL } from "@/content/site";
import type { LegalDoc } from "./types";

/*
 * Rendi documents (Nekodojo). This site is the original. The privacy policy is the draft of the app repo
 * (docs/privacidad/politica-es.md and policy-en.md), checked against the app code on 2026-12-14.
 * The app opens both pages in a WebView without JavaScript. If the app changes its data, Firebase, RevenueCat
 * or Premium, update this file and the dates in src/content/apps.ts.
 */

const GOOGLE_API_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const GOOGLE_PERMISSIONS = "https://myaccount.google.com/permissions";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy";

const contactEs = { list: [`Correo electrónico: ${CONTACT_EMAIL}`, "Responsable: Nekodojo", "Aplicación: Rendi (Android e iOS)"] };
const contactEn = { list: [`Email: ${CONTACT_EMAIL}`, "Controller: Nekodojo", "App: Rendi (Android and iOS)"] };

const privacyEs: LegalDoc = {
  intro: ["Rendi muestra en tu teléfono las estadísticas de tu cuenta de AdMob. No tenemos servidores propios: la app habla directo con Google."],
  sections: [
    {
      heading: "1. Tus datos de AdMob",
      blocks: [
        {
          list: [
            "Entras con tu cuenta de Google y nos das un permiso de solo lectura para los reportes de AdMob (admob.report). Rendi no puede cambiar nada en tu cuenta.",
            "Los reportes se guardan solo en tu teléfono, para que la app abra rápido y funcione sin conexión. Nadie más los recibe, tampoco nosotros.",
            "La sesión queda guardada en tu teléfono, con el ID, el nombre y el correo de la cuenta que elegiste, que se muestran en Ajustes. Se borran al cerrar sesión; si tienes notas, el ID se queda con ellas. Nunca vemos tu contraseña.",
            "Las notas que escribes en el gráfico se guardan solo en tu teléfono, junto al ID de tu cuenta. Si cierras sesión o la sesión vence, se quedan para cuando vuelvas a entrar; si entras con otra cuenta, se borran.",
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
            "Los errores de la app.",
            "El modelo del teléfono, la versión del sistema y el idioma.",
            "Tu ubicación aproximada, como el país o la ciudad, que Google deduce de la conexión. Rendi no pide permiso de ubicación.",
            "Un identificador que Firebase inventa para cada instalación.",
          ],
        },
        "Nunca incluyen tus ganancias, los nombres de tus apps ni tus identificadores de AdMob. Rendi no muestra anuncios ni usa el identificador de publicidad.",
        "Con el mismo identificador, Firebase Remote Config, también de Google, nos deja ajustar desde qué caída te avisa la app.",
        "Si vives en el Espacio Económico Europeo, el Reino Unido o Suiza, Rendi te pregunta al abrirla por primera vez y no envía nada hasta que aceptes. En el resto de países viene encendido. En todos puedes cambiarlo cuando quieras en Ajustes → Compartir datos de uso.",
      ],
    },
    {
      heading: "3. Compras",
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
      heading: "4. Borrar tus datos",
      blocks: [
        "Ajustes → Cerrar sesión elimina del teléfono los reportes y la sesión; tus notas se quedan y Google mantiene el permiso de Rendi.",
        `Ajustes → Borrar mis datos elimina del teléfono los reportes, tus notas y la sesión, y le pide a Google quitar el permiso de Rendi. Para quitar el permiso hace falta conexión: si no la había, quítalo en tu cuenta de Google: ${GOOGLE_PERMISSIONS}`,
        "Desinstalar la app borra los reportes y tus notas. En iPhone, borra tus datos antes: el sistema puede conservar la sesión de Google hasta que vuelvas a instalar Rendi.",
        `Cerrar sesión no cancela una suscripción: se cancela en Google Play o en el App Store. Para borrar también tu historial de compras en RevenueCat, escríbenos a ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. Cuánto tiempo se guardan",
      blocks: [
        {
          list: [
            "En tu teléfono: los reportes, la sesión y tus notas se guardan hasta que cierres sesión, borres tus datos o desinstales la app, como se explica arriba.",
            "Firebase Analytics: Google guarda los datos ligados al identificador de la instalación durante [Pendiente: 2 o 14 meses, según la consola de Firebase]. Después solo quedan resúmenes sin ese identificador.",
            "Firebase Crashlytics: Google guarda cada error durante 90 días.",
            "RevenueCat: guarda tu historial de compras mientras Rendi use el servicio, o hasta que nos pidas borrarlo. Google Play y el App Store guardan sus propios registros de compra según sus políticas.",
          ],
        },
      ],
    },
    {
      heading: "6. Tus derechos",
      blocks: [
        "Según la Ley 29733 de Protección de Datos Personales del Perú, puedes pedir acceder a tus datos, corregirlos, borrarlos u oponerte a que los usemos. Casi todo vive en tu teléfono y puedes borrarlo tú desde Ajustes. Para lo que guardan Firebase o RevenueCat, escríbenos a " + CONTACT_EMAIL + " y te responderemos en los plazos que fija la ley.",
        "Si no quedas conforme, puedes reclamar ante la Autoridad Nacional de Protección de Datos Personales del Perú o ante la autoridad de protección de datos de tu país.",
      ],
    },
    {
      heading: "7. Menores de edad",
      blocks: ["Rendi es una herramienta para desarrolladores y no está dirigida a menores de 13 años."],
    },
    {
      heading: "8. Cambios y contacto",
      blocks: [
        "Si esta política cambia, publicaremos aquí la nueva versión con su fecha. Para cualquier consulta, escríbenos:",
        contactEs,
        "Rendi no está afiliada a Google ni cuenta con su respaldo. AdMob es una marca de Google LLC.",
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  intro: ["Rendi shows your AdMob statistics on your phone. We have no servers of our own: the app talks directly to Google."],
  sections: [
    {
      heading: "1. Your AdMob data",
      blocks: [
        {
          list: [
            "You sign in with your Google account and give Rendi read-only access to your AdMob reports (admob.report). Rendi can't change anything in your account.",
            "Reports are stored only on your phone, so the app opens quickly and works offline. Nobody else receives them, including us.",
            "The session is stored on your phone, with the ID, name and email of the account you chose, which are shown in Settings. They are deleted when you sign out; if you have notes, the ID stays with them. We never see your password.",
            "The notes you write on the chart are stored only on your phone, along with your account ID. If you sign out or the session expires, they stay for when you sign in again; if you sign in with another account, they are deleted.",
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
            "App errors.",
            "The phone model, system version and language.",
            "Your approximate location, such as country or city, which Google derives from the connection. Rendi doesn't ask for location permission.",
            "An identifier that Firebase creates for each installation.",
          ],
        },
        "They never include your earnings, app names or AdMob identifiers. Rendi shows no ads and doesn't use the advertising identifier.",
        "With the same identifier, Firebase Remote Config, also by Google, lets us adjust how big a drop has to be before the app alerts you.",
        "If you live in the European Economic Area, the United Kingdom or Switzerland, Rendi asks you the first time you open it and sends nothing until you agree. In other countries it's on by default. Everywhere, you can change it at any time in Settings → Share usage data.",
      ],
    },
    {
      heading: "3. Purchases",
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
      heading: "4. Deleting your data",
      blocks: [
        "Settings → Sign out deletes the reports and the session from the phone; your notes stay and Google keeps Rendi's access.",
        `Settings → Delete my data deletes the reports, your notes and the session from the phone, and asks Google to remove Rendi's access. Removing access needs a connection: if there was none, remove it in your Google account: ${GOOGLE_PERMISSIONS}`,
        "Uninstalling the app deletes the reports and your notes. On iPhone, delete your data first: the system may keep the Google session until you install Rendi again.",
        `Signing out doesn't cancel a subscription: cancel it in Google Play or the App Store. To also delete your purchase history in RevenueCat, write to us at ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. How long data is kept",
      blocks: [
        {
          list: [
            "On your phone: the reports, the session and your notes are kept until you sign out, delete your data or uninstall the app, as explained above.",
            "Firebase Analytics: Google keeps the data tied to the installation identifier for [Pending: 2 or 14 months, per the Firebase console]. After that, only summaries without that identifier remain.",
            "Firebase Crashlytics: Google keeps each error for 90 days.",
            "RevenueCat: keeps your purchase history while Rendi uses the service, or until you ask us to delete it. Google Play and the App Store keep their own purchase records under their policies.",
          ],
        },
      ],
    },
    {
      heading: "6. Your rights",
      blocks: [
        "Under Peru's Personal Data Protection Law (Law 29733), you can ask to access, correct or delete your data, or object to our use of it. Almost everything lives on your phone, and you can delete it yourself from Settings. For what Firebase or RevenueCat keep, write to us at " + CONTACT_EMAIL + " and we'll answer within the time the law sets.",
        "If you're not satisfied, you can file a complaint with Peru's National Personal Data Protection Authority or with the data protection authority in your country.",
      ],
    },
    {
      heading: "7. Children",
      blocks: ["Rendi is a tool for developers and isn't directed at children under 13."],
    },
    {
      heading: "8. Changes and contact",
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
        "Para usar Rendi necesitas una cuenta de AdMob y entrar con tu cuenta de Google. La app pide un permiso de solo lectura para los reportes: no puede cambiar tus anuncios, tus pagos ni tu configuración.",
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
        "Rendi tiene funciones gratis y otras que requieren Premium, que se compra dentro de la app como suscripción o como pago único. El precio, el periodo y las condiciones de cualquier prueba gratis se muestran antes de pagar.",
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
      blocks: ["La app, su diseño, sus textos y su código son de Nekodojo, salvo los componentes de terceros, que tienen sus propias licencias. Tus datos y tus notas siguen siendo tuyos."],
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
        "To use Rendi you need an AdMob account and to sign in with your Google account. The app asks for read-only access to the reports: it can't change your ads, your payments or your settings.",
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
        "Rendi has free features and others that require Premium, which is bought in the app as a subscription or a one-time purchase. The price, the period and the conditions of any free trial are shown before you pay.",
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
      blocks: ["The app, its design, its texts and its code belong to Nekodojo, except for third-party components, which have their own licenses. Your data and your notes remain yours."],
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
