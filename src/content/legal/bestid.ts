import type { Locale } from "@/i18n/config";
import { CONTACT_EMAIL, SITE_URL } from "@/content/site";
import type { LegalDoc } from "./types";

/*
 * BestID documents (Nekodojo). This site is the original; Spanish is the original, English a reference translation.
 * Taken from docs/legal/politica-de-privacidad.md of the pet-care repo (BestID 0.6.0) on 2026-12-05. That draft
 * still has to go through legal advice on Peru's Law 29733 before the stores: if it changes, update this file and
 * the dates in src/content/apps.ts.
 */

const CRASHLYTICS_PRIVACY = "https://firebase.google.com/support/privacy";

const contactEs = { list: [`Correo electrónico: ${CONTACT_EMAIL}`, "Responsable: Nekodojo", "Aplicación: BestID (Android e iOS)"] };
const contactEn = { list: [`Email: ${CONTACT_EMAIL}`, "Controller: Nekodojo", "App: BestID (Android and iOS)"] };

const privacyEs: LegalDoc = {
  intro: [
    "BestID es una app de Nekodojo para llevar la cartilla de vacunación de tu mascota. En resumen: todo se guarda solo en tu teléfono, no hay cuenta ni servidor, y la app no tiene anuncios ni analítica. Lo único que sale del teléfono sin que lo pidas es un informe técnico cuando la app se cierra por un error.",
  ],
  sections: [
    {
      heading: "1. Qué datos guarda la app",
      blocks: [
        {
          list: [
            "De tu mascota: nombre, especie, raza, sexo, fecha de nacimiento, señas particulares, foto, vacunas, cuidados y peso.",
            "Tuyos (opcionales): tu nombre como tutor y tu dirección.",
            "Fotos de la cartilla, del sticker de la vacuna y de tu mascota.",
          ],
        },
      ],
    },
    {
      heading: "2. Dónde se guardan",
      blocks: [
        "Todo se guarda solo en tu teléfono. BestID no tiene cuenta, servidor ni base de datos en internet, y Nekodojo no recibe tus datos.",
        "Las fotos se guardan sin su ubicación ni otros metadatos.",
      ],
    },
    {
      heading: "3. Cuándo salen del teléfono",
      blocks: [
        "Solo cuando tú lo decides:",
        {
          list: [
            "Compartir ficha: creas un PDF y eliges con qué app enviarlo (por ejemplo, WhatsApp). La ficha nunca incluye tu dirección; tu nombre, solo si lo marcas.",
            "Respaldo: exportas un archivo con tus datos y fotos y eliges dónde guardarlo.",
            "Respaldo del sistema: si lo tienes activado, Android (Google) o iOS (Apple) pueden respaldar los datos de la app según la configuración de esas cuentas.",
          ],
        },
      ],
    },
    {
      heading: "4. Informes de errores (Firebase Crashlytics)",
      blocks: [
        "Si la app se cierra por un error, envía a Firebase Crashlytics (Google) un informe técnico para que podamos arreglarlo: la traza del error, el modelo del teléfono, la versión del sistema y de la app, y un identificador de instalación de Firebase que no te identifica.",
        "El informe no incluye los datos de tu mascota, tus fotos, tu nombre ni tu dirección. Viaja cifrado, puede procesarse en servidores de Google en Estados Unidos y se conserva 90 días.",
        `Más información: ${CRASHLYTICS_PRIVACY}`,
      ],
    },
    {
      heading: "5. Lo que la app no hace",
      blocks: [{ list: ["No muestra publicidad.", "No usa analítica ni rastreo publicitario.", "No vende ni cede datos a terceros."] }],
    },
    {
      heading: "6. Permisos",
      blocks: [
        {
          list: [
            "Cámara: para tomar fotos de la cartilla, del sticker y de tu mascota.",
            "Notificaciones: para avisarte de las próximas vacunas y cuidados. Los avisos se programan en el teléfono.",
          ],
        },
      ],
    },
    {
      heading: "7. Tus derechos",
      blocks: [
        "Como todo queda en tu teléfono, tú controlas tus datos:",
        {
          list: [
            "Puedes corregirlos o eliminarlos en la app.",
            "Puedes borrarlo todo en Ajustes → Borrar todos los datos.",
            "Al desinstalar la app, se borran sus datos del teléfono.",
          ],
        },
        "Para ejercer tus derechos de acceso, rectificación, cancelación y oposición (Ley N.º 29733 de Protección de Datos Personales del Perú), o para cualquier consulta, escríbenos.",
      ],
    },
    {
      heading: "8. Menores de edad",
      blocks: ["BestID está pensada para dueños de mascotas mayores de 18 años y no recopila datos de menores."],
    },
    {
      heading: "9. Cambios",
      blocks: [
        `Si esta política cambia, lo indicaremos en la app y en ${SITE_URL}/apps/bestid/privacy, con su fecha de actualización. Si en el futuro la app lee la cartilla con un servicio externo, esta política dirá antes qué se envía y a quién.`,
      ],
    },
    { heading: "10. Contacto", blocks: [contactEs] },
  ],
};

const privacyEn: LegalDoc = {
  intro: [
    "BestID is a Nekodojo app to keep your pet's vaccination card. In short: everything is stored only on your phone, there is no account or server, and the app has no ads or analytics. The only thing that leaves the phone without you asking is a technical report when the app closes because of an error.",
  ],
  sections: [
    {
      heading: "1. What data the app stores",
      blocks: [
        {
          list: [
            "About your pet: name, species, breed, sex, date of birth, distinguishing marks, photo, vaccines, care and weight.",
            "About you (optional): your name as the owner and your address.",
            "Photos of the vaccination card, the vaccine sticker and your pet.",
          ],
        },
      ],
    },
    {
      heading: "2. Where it is stored",
      blocks: [
        "Everything is stored only on your phone. BestID has no account, server or online database, and Nekodojo doesn't receive your data.",
        "Photos are saved without their location or other metadata.",
      ],
    },
    {
      heading: "3. When data leaves the phone",
      blocks: [
        "Only when you decide:",
        {
          list: [
            "Share sheet: you create a PDF and choose which app to send it with (for example, WhatsApp). The sheet never includes your address; your name only if you tick it.",
            "Backup: you export a file with your data and photos and choose where to save it.",
            "System backup: if you have it turned on, Android (Google) or iOS (Apple) may back up the app's data according to those accounts' settings.",
          ],
        },
      ],
    },
    {
      heading: "4. Crash reports (Firebase Crashlytics)",
      blocks: [
        "If the app closes because of an error, it sends Firebase Crashlytics (Google) a technical report so we can fix it: the error trace, the phone model, the system and app versions, and a Firebase installation identifier that doesn't identify you.",
        "The report doesn't include your pet's data, your photos, your name or your address. It is encrypted in transit, may be processed on Google servers in the United States and is kept for 90 days.",
        `More information: ${CRASHLYTICS_PRIVACY}`,
      ],
    },
    {
      heading: "5. What the app doesn't do",
      blocks: [{ list: ["It doesn't show ads.", "It doesn't use analytics or ad tracking.", "It doesn't sell or share data with third parties."] }],
    },
    {
      heading: "6. Permissions",
      blocks: [
        {
          list: [
            "Camera: to take photos of the card, the sticker and your pet.",
            "Notifications: to remind you of upcoming vaccines and care. Reminders are scheduled on the phone.",
          ],
        },
      ],
    },
    {
      heading: "7. Your rights",
      blocks: [
        "Since everything stays on your phone, you control your data:",
        {
          list: [
            "You can correct or delete it in the app.",
            "You can erase everything in Settings → Delete all data.",
            "Uninstalling the app deletes its data from the phone.",
          ],
        },
        "To exercise your rights of access, rectification, cancellation and objection (Peru's Personal Data Protection Law No. 29733), or for any question, write to us.",
      ],
    },
    {
      heading: "8. Children",
      blocks: ["BestID is meant for pet owners aged 18 or over and doesn't collect data from children."],
    },
    {
      heading: "9. Changes",
      blocks: [
        `If this policy changes, we'll say so in the app and at ${SITE_URL}/en/apps/bestid/privacy, with its update date. If the app ever reads the card with an external service, this policy will first say what is sent and to whom.`,
      ],
    },
    { heading: "10. Contact", blocks: [contactEn] },
  ],
};

const termsEs: LegalDoc = {
  intro: ["Estos términos regulan el uso de BestID, una app de Nekodojo. Al usarla, los aceptas."],
  sections: [
    {
      heading: "1. Qué es BestID",
      blocks: [
        "BestID te ayuda a llevar la cartilla de vacunación de tu mascota en el teléfono: vacunas, desparasitaciones, cuidados, peso y fotos de la cartilla, con avisos de las próximas dosis. Es gratis, sin anuncios ni compras dentro de la app.",
      ],
    },
    {
      heading: "2. No reemplaza a tu veterinario",
      blocks: [
        "BestID es una herramienta de organización, no un servicio veterinario. Las fechas de las próximas dosis son una ayuda calculada con lo que registras: confírmalas siempre con tu veterinario y con la cartilla original.",
      ],
    },
    {
      heading: "3. Tus datos y tus respaldos",
      blocks: [
        "Los datos los registras tú y se guardan solo en tu teléfono. Si borras la app o pierdes el teléfono sin un respaldo, se pierden: exporta un respaldo de vez en cuando desde Ajustes → Respaldo.",
      ],
    },
    {
      heading: "4. Uso aceptable",
      blocks: ["No uses la app para actividades ilegales ni para registrar datos de otras personas sin su consentimiento."],
    },
    {
      heading: "5. Propiedad intelectual",
      blocks: ["La app, su diseño y su código son de Nekodojo. Tus datos y tus fotos siguen siendo tuyos."],
    },
    {
      heading: "6. Garantías y responsabilidad",
      blocks: [
        "La app se ofrece «tal cual». Haremos lo posible por que funcione bien y por que los avisos lleguen a tiempo, pero no garantizamos que no tenga interrupciones o errores, ni que el sistema del teléfono entregue cada aviso. En la medida que la ley lo permita, Nekodojo no responde por pérdidas derivadas del uso de la app.",
      ],
    },
    {
      heading: "7. Cambios",
      blocks: ["Podemos actualizar estos términos. La versión vigente es la publicada aquí, con su fecha de actualización."],
    },
    { heading: "8. Ley aplicable", blocks: ["Estos términos se rigen por las leyes de la República del Perú."] },
    { heading: "9. Contacto", blocks: ["Para consultas sobre estos términos:", contactEs] },
  ],
};

const termsEn: LegalDoc = {
  intro: ["These terms govern the use of BestID, a Nekodojo app. By using it, you accept them."],
  sections: [
    {
      heading: "1. What BestID is",
      blocks: [
        "BestID helps you keep your pet's vaccination card on your phone: vaccines, deworming, care, weight and photos of the card, with reminders of upcoming doses. It is free, with no ads or in-app purchases.",
      ],
    },
    {
      heading: "2. It doesn't replace your vet",
      blocks: [
        "BestID is an organizing tool, not a veterinary service. Upcoming dose dates are a help calculated from what you record: always confirm them with your vet and with the original card.",
      ],
    },
    {
      heading: "3. Your data and your backups",
      blocks: [
        "You enter the data and it is stored only on your phone. If you delete the app or lose the phone without a backup, it is lost: export a backup from time to time from Settings → Backup.",
      ],
    },
    {
      heading: "4. Acceptable use",
      blocks: ["Don't use the app for illegal activities or to record other people's data without their consent."],
    },
    {
      heading: "5. Intellectual property",
      blocks: ["The app, its design and its code belong to Nekodojo. Your data and your photos remain yours."],
    },
    {
      heading: "6. Warranties and liability",
      blocks: [
        "The app is provided \"as is\". We'll do our best to keep it working well and to have reminders arrive on time, but we don't guarantee it will be free of interruptions or errors, or that the phone's system will deliver every reminder. To the extent the law allows, Nekodojo isn't liable for losses arising from using the app.",
      ],
    },
    {
      heading: "7. Changes",
      blocks: ["We may update these terms. The current version is the one published here, with its update date."],
    },
    { heading: "8. Governing law", blocks: ["These terms are governed by the laws of the Republic of Peru."] },
    { heading: "9. Contact", blocks: ["For questions about these terms:", contactEn] },
  ],
};

export const bestidLegal: Record<"privacy" | "terms", Record<Locale, LegalDoc>> = {
  privacy: { es: privacyEs, en: privacyEn },
  terms: { es: termsEs, en: termsEn },
};
