import type { Locale } from "@/i18n/config";
import { CONTACT_EMAIL, SITE_URL } from "@/content/site";
import type { LegalDoc } from "./types";

/*
 * Goals documents (Nekodojo). This site is the original: the app opens /apps/goals/privacy and /terms from Settings
 * and the paywall. Written from site/ of the goals repo and checked against the app's code (Goals 0.1.0) on
 * 2026-12-27. If the app starts sending analytics, adds an account or turns on Android backup, update this first.
 */

const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy";
const APPLE_EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

const contactEs = { list: [`Correo electrónico: ${CONTACT_EMAIL}`, "Responsable: Nekodojo", "Aplicación: Goals (Android e iOS)"] };
const contactEn = { list: [`Email: ${CONTACT_EMAIL}`, "Controller: Nekodojo", "App: Goals (Android and iOS)"] };

const privacyEs: LegalDoc = {
  intro: [
    "Goals es una app de Nekodojo para planificar y seguir tus metas personales. En resumen: tus metas, registros, notas y reflexiones se quedan en tu teléfono. Goals no tiene cuenta, sincronización en la nube, anuncios ni rastreo. Lo único que sale de tu teléfono sin que lo compartas tú es lo que la tienda y nuestro proveedor de suscripciones necesitan para las compras.",
  ],
  sections: [
    {
      heading: "1. Datos guardados en tu teléfono",
      blocks: [
        "Todo lo que ingresas se guarda en una base de datos dentro de la app: metas, actividades y planes, registros y notas, resultados, hitos, reflexiones semanales, postales, XP, logros, horarios de recordatorios y ajustes. No podemos ver estos datos y la app no los envía a nadie.",
        "En iPhone, la copia de seguridad de iCloud puede incluir los datos de la app, según los términos de Apple. En Android, la app no se incluye en la copia de seguridad de Google.",
      ],
    },
    {
      heading: "2. Datos que salen de tu teléfono",
      blocks: [
        {
          list: [
            "Compras: si te suscribes a Goals Pro, la compra la gestiona App Store o Google Play. Usamos RevenueCat para comprobar si tu suscripción está activa. RevenueCat recibe un identificador aleatorio de usuario de la app, tu historial de compras de esta app y datos técnicos como la versión de la app, el modelo del teléfono, el país y la tienda. Nunca recibe tus metas ni tus notas.",
            "Compartir: cuando exportas tus datos o compartes tu reporte mensual, el archivo o el texto va solo adonde elijas en el menú de compartir del teléfono. El reporte mensual oculta los nombres de tus metas salvo que los actives.",
          ],
        },
        `Política de privacidad de RevenueCat: ${REVENUECAT_PRIVACY}`,
      ],
    },
    {
      heading: "3. Estadísticas de uso",
      blocks: [
        "La app puede anotar eventos anónimos como «meta creada» o «sesión registrada», sin títulos, notas, reflexiones ni ningún texto que escribas. En la versión actual se quedan en tu teléfono y no se envían a ningún lado.",
        "Puedes desactivarlos en Ajustes → Compartir datos de uso anónimos. Si empezamos a enviarlos a un servicio de analítica, primero actualizaremos esta política y el ajuste seguirá funcionando.",
      ],
    },
    {
      heading: "4. Notificaciones",
      blocks: ["Los recordatorios se crean en tu teléfono. No hay un servidor de notificaciones."],
    },
    {
      heading: "5. Tus opciones y derechos",
      blocks: [
        {
          list: [
            "Exportar: Ajustes → Exportar mis datos (JSON para todos, CSV con Pro).",
            "Borrar: Ajustes → Borrar todos los datos locales, o desinstala la app. Queda lo que esté en una copia de iCloud o en un archivo que hayas exportado.",
            "Cancelar una suscripción nunca borra tus datos.",
          ],
        },
        "Si tienes preguntas sobre los datos de compra que guarda RevenueCat, o quieres ejercer tus derechos de acceso, rectificación, eliminación u oposición según la ley de tu país, escríbenos y te ayudaremos.",
      ],
    },
    {
      heading: "6. Menores de edad",
      blocks: ["Goals no está dirigida a menores de 13 años y no recopilamos sus datos personales a sabiendas."],
    },
    {
      heading: "7. Cambios",
      blocks: [
        `Si esta política cambia, lo indicaremos en ${SITE_URL}/apps/goals/privacy, con su fecha de actualización. Los cambios importantes, como que los datos salgan del teléfono de una forma nueva, también se mostrarán en la app.`,
      ],
    },
    { heading: "8. Contacto", blocks: [contactEs] },
  ],
};

const privacyEn: LegalDoc = {
  intro: [
    "Goals is a Nekodojo app to plan and track your personal goals. In short: your goals, logs, notes and reflections stay on your phone. Goals has no account, no cloud sync, no ads and no tracking. The only data that leaves your phone without you sharing it is what the store and our subscription provider need for purchases.",
  ],
  sections: [
    {
      heading: "1. Data stored on your phone",
      blocks: [
        "Everything you enter is saved in a database inside the app: goals, activities and plans, logs and notes, results, milestones, weekly reflections, postcards, XP, achievements, reminder times and settings. We cannot see this data and the app doesn't send it to anyone.",
        "On iPhone, your iCloud backup may include the app's data, under Apple's terms. On Android, the app isn't included in Google's backup.",
      ],
    },
    {
      heading: "2. Data that leaves your phone",
      blocks: [
        {
          list: [
            "Purchases: if you subscribe to Goals Pro, the purchase is handled by the App Store or Google Play. We use RevenueCat to check whether your subscription is active. RevenueCat receives a random app user ID, your purchase history for this app, and technical data such as the app version, phone model, country and store. It never receives your goals or notes.",
            "Sharing: when you export your data or share your monthly report, the file or text goes only where you choose in the phone's share sheet. The monthly report hides your goal names unless you turn them on.",
          ],
        },
        `RevenueCat privacy policy: ${REVENUECAT_PRIVACY}`,
      ],
    },
    {
      heading: "3. Usage statistics",
      blocks: [
        "The app can note anonymous events such as “goal created” or “session logged”, without titles, notes, reflections or any text you write. In the current version they stay on your phone and are not sent anywhere.",
        "You can turn them off in Settings → Share anonymous usage data. If we start sending them to an analytics service, we will update this policy first and the setting will keep working.",
      ],
    },
    {
      heading: "4. Notifications",
      blocks: ["Reminders are created on your phone. There is no notification server."],
    },
    {
      heading: "5. Your choices and rights",
      blocks: [
        {
          list: [
            "Export: Settings → Export my data (JSON for everyone, CSV with Pro).",
            "Delete: Settings → Delete all local data, or uninstall the app. Anything in an iCloud backup or in a file you exported remains.",
            "Cancelling a subscription never deletes your data.",
          ],
        },
        "For questions about purchase data held by RevenueCat, or to exercise your rights of access, rectification, deletion or objection under your country's law, write to us and we will help.",
      ],
    },
    {
      heading: "6. Children",
      blocks: ["Goals is not directed at children under 13, and we do not knowingly collect their personal data."],
    },
    {
      heading: "7. Changes",
      blocks: [
        `If this policy changes, we'll say so at ${SITE_URL}/en/apps/goals/privacy, with its update date. Important changes, such as data leaving the phone in a new way, will also be shown in the app.`,
      ],
    },
    { heading: "8. Contact", blocks: [contactEn] },
  ],
};

const termsEs: LegalDoc = {
  intro: ["Estos términos regulan el uso de Goals, una app de Nekodojo. Al usarla, los aceptas. Si no estás de acuerdo, por favor no uses la app."],
  sections: [
    { heading: "1. Qué es Goals", blocks: ["Goals te ayuda a planificar y seguir tus metas personales, con recordatorios, revisiones semanales y un juego de niveles que premia tu constancia."] },
    {
      heading: "2. No es asesoría profesional",
      blocks: [
        "Las estimaciones, los análisis y las sugerencias de plan se basan solo en lo que registras. No son garantías, ni asesoría médica, de salud, financiera ni de ningún otro tipo profesional. Para decisiones de salud o dinero, consulta a un profesional calificado.",
        "La XP, los niveles y los atributos de crecimiento son mecánicas de juego que premian tu esfuerzo. No miden tus capacidades, tu salud ni tu valor.",
      ],
    },
    {
      heading: "3. Suscripción Goals Pro",
      blocks: [
        {
          list: [
            "Goals Pro es una suscripción opcional de renovación automática, mensual o anual. El precio se muestra en la app antes de comprar y lo cobra App Store o Google Play a tu cuenta de la tienda.",
            "Se renueva automáticamente salvo que la canceles al menos 24 horas antes de que termine el periodo actual. La renovación se cobra dentro de las 24 horas previas al fin del periodo.",
            "Puedes gestionarla o cancelarla en los ajustes de tu cuenta de App Store o Google Play, o desde Ajustes → Suscripción en la app. Borrar la app no la cancela.",
            "Si se ofrece una prueba gratuita, la parte no usada termina al comprar una suscripción.",
            "Los reembolsos los gestionan Apple o Google según sus políticas.",
            "Si Pro termina, todos tus datos se conservan. Las funciones Pro (por ejemplo, más de 3 metas activas, sugerencias adaptativas en todas las metas, simulaciones «¿y si…?», historial completo, temas premium, exportación CSV y el reporte mensual) dejan de estar disponibles hasta que vuelvas a suscribirte.",
          ],
        },
      ],
    },
    {
      heading: "4. Tus datos",
      blocks: [`Tus datos se guardan en tu teléfono y te pertenecen. Si borras la app o pierdes el teléfono, puedes perderlos. Consulta la política de privacidad: ${SITE_URL}/apps/goals/privacy`],
    },
    { heading: "5. Uso aceptable", blocks: ["No hagas un mal uso de la app, por ejemplo intentando evitar los pagos o aplicando ingeniería inversa para perjudicar a otros."] },
    {
      heading: "6. Garantías y responsabilidad",
      blocks: [
        "La app se ofrece «tal cual». En la medida en que la ley lo permita, no somos responsables de daños indirectos ni de la pérdida de datos. Nada en estos términos limita los derechos irrenunciables que te da la ley de protección al consumidor.",
      ],
    },
    { heading: "7. Apple", blocks: [`Para la app de iOS también aplica el Contrato de licencia de usuario final estándar de Apple: ${APPLE_EULA}`] },
    { heading: "8. Cambios", blocks: ["Podemos actualizar estos términos. La versión vigente es la publicada aquí, con su fecha de actualización."] },
    { heading: "9. Contacto", blocks: ["Para consultas sobre estos términos:", contactEs] },
  ],
};

const termsEn: LegalDoc = {
  intro: ["These terms govern the use of Goals, a Nekodojo app. By using it, you accept them. If you don't agree, please don't use the app."],
  sections: [
    { heading: "1. What Goals is", blocks: ["Goals helps you plan and track your personal goals, with reminders, weekly reviews and a game of levels that rewards your consistency."] },
    {
      heading: "2. Not professional advice",
      blocks: [
        "Estimates, insights and plan suggestions are based only on what you log. They are not guarantees, nor medical, health, financial or any other professional advice. For decisions about health or money, talk to a qualified professional.",
        "XP, levels and growth attributes are game mechanics that reward your effort. They don't measure your abilities, your health or your worth.",
      ],
    },
    {
      heading: "3. Goals Pro subscription",
      blocks: [
        {
          list: [
            "Goals Pro is an optional auto-renewing subscription, monthly or yearly. The price is shown in the app before you buy and is charged by the App Store or Google Play to your store account.",
            "It renews automatically unless you cancel at least 24 hours before the current period ends. The renewal is charged within the 24 hours before the period ends.",
            "You can manage or cancel it in your App Store or Google Play account settings, or from Settings → Subscription in the app. Deleting the app doesn't cancel it.",
            "If a free trial is offered, any unused part ends when you buy a subscription.",
            "Refunds are handled by Apple or Google under their policies.",
            "If Pro ends, all your data is kept. Pro features (for example, more than 3 active goals, adaptive suggestions on every goal, what-if simulations, full history, premium themes, CSV export and the monthly report) stop being available until you subscribe again.",
          ],
        },
      ],
    },
    {
      heading: "4. Your data",
      blocks: [`Your data is stored on your phone and belongs to you. If you delete the app or lose the phone, you may lose it. See the privacy policy: ${SITE_URL}/en/apps/goals/privacy`],
    },
    { heading: "5. Acceptable use", blocks: ["Don't misuse the app, for example by trying to avoid payments or reverse engineering it to harm others."] },
    {
      heading: "6. Warranties and liability",
      blocks: [
        "The app is provided \"as is\". To the extent the law allows, we aren't liable for indirect damages or loss of data. Nothing in these terms limits the rights that consumer protection law gives you and that can't be waived.",
      ],
    },
    { heading: "7. Apple", blocks: [`Apple's standard End User License Agreement also applies to the iOS app: ${APPLE_EULA}`] },
    { heading: "8. Changes", blocks: ["We may update these terms. The current version is the one published here, with its update date."] },
    { heading: "9. Contact", blocks: ["For questions about these terms:", contactEn] },
  ],
};

export const goalsLegal: Record<"privacy" | "terms", Record<Locale, LegalDoc>> = {
  privacy: { es: privacyEs, en: privacyEn },
  terms: { es: termsEs, en: termsEn },
};
