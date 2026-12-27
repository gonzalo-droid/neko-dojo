import type { Locale } from "@/i18n/config";

type L<T = string> = Record<Locale, T>;

export type AppSlug = "animequote" | "mtcquiz" | "apruebasucamec" | "peruxhunter" | "anki-dojo" | "goals" | "subtrack" | "cozygiftdrop" | "bestid" | "rendi";

/**
 * available       → published in a store
 * in-development  → being built, has a waitlist
 * testing         → in TestFlight / Play testing, not public in the stores yet
 * pending         → status not confirmed yet, has a waitlist
 */
export type AppStatus = "available" | "testing" | "in-development" | "pending";

export type StoreLink = {
  store: "google-play" | "app-store";
  /** null = link not confirmed yet; the UI shows "pending" instead of a button. */
  url: string | null;
};

export type Faq = { q: string; a: string };

export type AppEntry = {
  slug: AppSlug;
  name: string;
  status: AppStatus;
  /** True while texts, icon or screenshots are placeholders. */
  provisional: boolean;
  icon: { src: string } | { glyph: string };
  /** Small preview of the app's identity, used on studio cards. */
  preview: { canvas: string; ink: string; muted: string; accent: string; fontVar: string };
  tagline: L;
  summary: L;
  stores: StoreLink[];
  /** A free tool of the app that runs on this site (internal path), linked from the home cards and the footer. */
  webTool?: { path: string; label: L };
  /** Real average rating shown in the stores. Leave it out until an app has about 10 votes. */
  rating?: number;
  /**
   * Real screenshot for the studio cards (public path). framed: the image already has its own
   * phone mockup; otherwise the card draws one around the bare screen.
   */
  screenshot?: { src: string; width: number; height: number; alt: L; framed?: boolean };
  legal:
    | {
        mode: "live";
        /** Last update of each document: "YYYY-MM-DD", or "YYYY-MM" when only the month is known. */
        privacy: string;
        terms: string;
        /**
         * Where the original is published, when this site holds a copy (its Spanish page then
         * points canonical there). Leave it out when this site is the original.
         */
        publishedAt?: { privacy?: string; terms?: string };
      }
    | { mode: "draft" };
  support: {
    faq: L<Faq[]>;
    /** Steps to delete data. Shown on the app's support page under a stable anchor. */
    dataDeletion: L<string[]>;
  };
};

export const apps: AppEntry[] = [
  {
    slug: "animequote",
    name: "AnimeQuote",
    status: "available",
    provisional: false,
    icon: { src: "/apps/animequote/logo.png" },
    preview: { canvas: "#F7F4FF", ink: "#1C1638", muted: "#625882", accent: "#6D4AE0", fontVar: "--font-playfair" },
    tagline: {
      es: "Frases del universo anime, en tu pantalla cada día",
      en: "Anime quotes on your screen, every day",
    },
    summary: {
      es: "Frases de anime en notificaciones, en un widget y como imágenes para compartir.",
      en: "Anime quotes in notifications, in a widget and as images to share.",
    },
    stores: [
      { store: "google-play", url: "https://play.google.com/store/apps/details?id=com.gondroid.quoteanime" },
      { store: "app-store", url: "https://apps.apple.com/pe/app/anime-quote-frases-de-anime/id6762100338?l=en-GB" },
    ],
    screenshot: {
      src: "/apps/animequote/home_app.webp",
      width: 900,
      height: 1901,
      framed: true,
      alt: {
        es: "Pantalla principal de AnimeQuote mostrando una frase de anime a pantalla completa",
        en: "AnimeQuote home screen showing a full-screen anime quote",
      },
    },
    legal: {
      mode: "live",
      privacy: "2026-04",
      terms: "2026-04",
    },
    support: {
      faq: {
        es: [
          { q: "¿Necesito una cuenta?", a: "No. AnimeQuote se usa sin registro." },
          { q: "¿Dónde se guardan mis favoritas?", a: "Solo en tu dispositivo. No se envían a ningún servidor." },
          { q: "No me llegan las notificaciones", a: "Revisa que estén activadas en la app y en los ajustes del sistema, y que la hora actual esté dentro del horario que elegiste." },
        ],
        en: [
          { q: "Do I need an account?", a: "No. AnimeQuote works without signing up." },
          { q: "Where are my favorites stored?", a: "Only on your device. They are never sent to a server." },
          { q: "I'm not getting notifications", a: "Check that they are on in the app and in your system settings, and that the current time is inside the schedule you picked." },
        ],
      },
      dataDeletion: {
        es: [
          "AnimeQuote no crea cuentas, así que no hay una cuenta que eliminar.",
          "Tus favoritas viven solo en tu dispositivo. Para borrarlas, quítalas desde la app o borra los datos de la app en los ajustes del sistema.",
          "Al desinstalar la app se elimina toda la información guardada localmente.",
        ],
        en: [
          "AnimeQuote doesn't create accounts, so there is no account to delete.",
          "Your favorites live only on your device. To remove them, unfavorite them in the app or clear the app's data in your system settings.",
          "Uninstalling the app deletes everything stored locally.",
        ],
      },
    },
  },
  {
    slug: "mtcquiz",
    name: "MTCQuiz",
    status: "available",
    provisional: false,
    icon: { src: "/apps/mtcquiz/logo.png" },
    preview: { canvas: "#F6F7FC", ink: "#161B3D", muted: "#4F5675", accent: "#3949AB", fontVar: "--font-outfit" },
    tagline: {
      es: "Practica el balotario del MTC y llega listo a tu examen de brevete",
      en: "Practice the MTC question bank and walk into your license test ready",
    },
    summary: {
      es: "Las preguntas oficiales del examen de reglas de tránsito del MTC, con simulacros cronometrados y sin internet.",
      en: "The official questions of Peru's MTC traffic rules test, with timed practice exams and no internet needed.",
    },
    stores: [
      { store: "google-play", url: "https://play.google.com/store/apps/details?id=com.gondroid.mtcquiz" },
      { store: "app-store", url: "https://apps.apple.com/pe/app/mtcquiz-examen-brevete-per%C3%BA/id6800840447" },
    ],
    webTool: { path: "/apps/mtcquiz/simulador", label: { es: "Simulacro MTC gratis", en: "Free MTC test simulator" } },
    screenshot: {
      src: "/apps/mtcquiz/home.webp",
      width: 920,
      height: 2000,
      alt: {
        es: "Pantalla de inicio de MTCQuiz con las categorías de licencia A-I, A-IIa, A-IIb y A-IIIa",
        en: "MTCQuiz home screen listing the A-I, A-IIa, A-IIb and A-IIIa license categories",
      },
    },
    legal: {
      mode: "live",
      privacy: "2026-12-01",
      terms: "2026-08-11",
      publishedAt: {
        terms: "https://gonzalo-lozg.me/apps-docs/mtcquiz/term/",
      },
    },
    support: {
      faq: {
        es: [
          { q: "¿MTCQuiz es una app oficial?", a: "No. Es una app independiente de Nekodojo y no está afiliada al Ministerio de Transportes y Comunicaciones (MTC)." },
          { q: "¿De dónde salen las preguntas?", a: "Del balotario oficial que publica el MTC para cada categoría de licencia. Copiamos preguntas, respuestas e imágenes tal cual, incluso sus erratas, porque el examen real se califica contra ese documento." },
          { q: "¿Qué categorías incluye?", a: "Nueve: A-I, A-IIa, A-IIb, A-IIIa, A-IIIb y A-IIIc de la clase A, y B-IIa, B-IIb y B-IIc de la clase B. En total, unas 2.200 preguntas." },
          { q: "¿Necesito internet o una cuenta?", a: "No necesitas cuenta. Las preguntas están guardadas en la app, así que puedes estudiar y hacer simulacros sin conexión." },
          { q: "¿Es gratis?", a: "Sí, con anuncios. Premium es opcional y quita los anuncios; se paga a través de la tienda." },
        ],
        en: [
          { q: "Is MTCQuiz an official app?", a: "No. It's an independent Nekodojo app and isn't affiliated with Peru's Ministry of Transport and Communications (MTC)." },
          { q: "Where do the questions come from?", a: "From the official question bank the MTC publishes for each license category. Questions, answers and images are copied as they are, typos included, because the real test is graded against that document." },
          { q: "Which categories are included?", a: "Nine: A-I, A-IIa, A-IIb, A-IIIa, A-IIIb and A-IIIc in class A, and B-IIa, B-IIb and B-IIc in class B. About 2,200 questions in total." },
          { q: "Do I need internet or an account?", a: "You don't need an account. The questions are stored in the app, so you can study and take practice tests offline." },
          { q: "Is it free?", a: "Yes, with ads. Premium is optional and removes the ads; it's paid through the store." },
        ],
      },
      dataDeletion: {
        es: [
          "MTCQuiz no te pide crear una cuenta, así que no hay una cuenta que eliminar.",
          "Tus resultados, tu historial y tu racha de estudio se guardan solo en tu dispositivo. Para borrarlos, borra los datos de la app en los ajustes del sistema o desinstálala.",
          "Para pedir el acceso, la corrección o la eliminación de otros datos (por ejemplo, los de analítica o reportes de errores en Android), escribe al correo que figura en la política de privacidad.",
        ],
        en: [
          "MTCQuiz doesn't ask you to create an account, so there is no account to delete.",
          "Your results, history and study streak are stored only on your device. To delete them, clear the app's data in your system settings or uninstall it.",
          "To ask for access to, correction or deletion of other data (for example, analytics or crash reports on Android), write to the email listed in the privacy policy.",
        ],
      },
    },
  },
  {
    slug: "apruebasucamec",
    name: "ApruebaSUCAMEC",
    // Published on Google Play and the App Store (links confirmed 2026-11-25).
    // Package name and bundle id: com.nekodojo.sucamecquiz.
    status: "available",
    // Texts, logo and screenshots are real (iOS build of the app).
    provisional: false,
    icon: { src: "/apps/apruebasucamec/logo.png" },
    preview: { canvas: "#F4F6FB", ink: "#1A1F36", muted: "#4A5272", accent: "#1A3A6B", fontVar: "--font-poppins" },
    tagline: {
      es: "Practica el examen de SUCAMEC y llega listo a tu licencia de armas",
      en: "Practice for the SUCAMEC test and walk in ready for your firearms license",
    },
    summary: {
      es: "Preguntas tipo examen para el examen teórico de SUCAMEC, con simulacros cronometrados y sin internet.",
      en: "Exam-style questions for Peru's SUCAMEC written test, with timed practice exams and no internet needed.",
    },
    stores: [
      { store: "google-play", url: "https://play.google.com/store/apps/details?id=com.nekodojo.sucamecquiz" },
      { store: "app-store", url: "https://apps.apple.com/pe/app/apruebasucamec/id6836632721" },
    ],
    screenshot: {
      src: "/apps/apruebasucamec/home.webp",
      width: 920,
      height: 1999,
      alt: {
        es: "Pantalla de inicio de ApruebaSUCAMEC con los modos de estudio y los tipos de licencia L1 a L6",
        en: "ApruebaSUCAMEC home screen with the study modes and the L1 to L6 license types",
      },
    },
    legal: {
      mode: "live",
      privacy: "2026-11-23",
      terms: "2026-11-17",
    },
    support: {
      faq: {
        es: [
          { q: "¿ApruebaSUCAMEC es una app oficial?", a: "No. Es una app independiente de Nekodojo y no está afiliada a la SUCAMEC ni a ninguna entidad del Estado peruano." },
          { q: "¿Cuántas preguntas tiene?", a: "100 preguntas tipo examen: 65 de opción múltiple y 35 de verdadero o falso. El simulacro tipo examen y el personalizado eligen preguntas al azar en cada intento." },
          { q: "¿Cómo funciona el simulacro tipo examen?", a: "Te da 5 preguntas al azar y 10 minutos para responderlas. Al terminar ves tu porcentaje y si aprobaste (70 % o más). Durante este simulacro no se muestran anuncios." },
          { q: "¿Necesito internet o una cuenta?", a: "No necesitas cuenta. Las preguntas y el manual vienen dentro de la app, así que estudias sin conexión. Solo los anuncios y las páginas legales usan internet." },
          { q: "¿Es gratis?", a: "Sí, con anuncios: un banner en los modos de práctica. Antes de cargar anuncios, la app te pide tu consentimiento cuando corresponde." },
        ],
        en: [
          { q: "Is ApruebaSUCAMEC an official app?", a: "No. It's an independent Nekodojo app and isn't affiliated with SUCAMEC or any Peruvian government body." },
          { q: "How many questions does it have?", a: "100 exam-style questions: 65 multiple choice and 35 true or false. The exam simulation and the custom practice pick random questions on every attempt." },
          { q: "How does the exam simulation work?", a: "It gives you 5 random questions and 10 minutes to answer them. When you finish, you see your score and whether you passed (70% or more). No ads are shown during this simulation." },
          { q: "Do I need internet or an account?", a: "You don't need an account. The questions and the manual are inside the app, so you can study offline. Only the ads and the legal pages use the internet." },
          { q: "Is it free?", a: "Yes, with ads: a banner in the practice modes. Before loading ads, the app asks for your consent where it applies." },
        ],
      },
      dataDeletion: {
        es: [
          "ApruebaSUCAMEC no crea cuentas, así que no hay una cuenta que eliminar.",
          "Tu historial de resultados y el tamaño de letra se guardan solo en tu teléfono. Para borrar el historial, ve a Configuraciones → Limpiar historial. Para borrarlo todo, borra los datos de la app en los ajustes del sistema o desinstálala.",
          "Los datos que usa Google AdMob para mostrar anuncios los gestiona Google. Puedes cambiar tu consentimiento en Configuraciones → Preferencias de anuncios (si la opción aparece en tu región) y restablecer el identificador de publicidad en los ajustes de tu teléfono.",
        ],
        en: [
          "ApruebaSUCAMEC doesn't create accounts, so there is no account to delete.",
          "Your results history and font size are stored only on your phone. To delete the history, go to Settings → Clear history. To delete everything, clear the app's data in your system settings or uninstall it.",
          "The data Google AdMob uses to show ads is handled by Google. You can change your consent in Settings → Ad preferences (if the option appears in your region) and reset the advertising ID in your phone's settings.",
        ],
      },
    },
  },
  {
    slug: "peruxhunter",
    name: "Cazadores Perú",
    // On the App Store since 2026-11-25 (iPhone) and on Google Play since 2026-12-02.
    status: "available",
    // Texts are the app's own; screenshots are real (iOS) with faces, names and IDs pixelated.
    provisional: false,
    icon: { src: "/apps/peruxhunter/logo.png" },
    preview: { canvas: "#EFE4CC", ink: "#2B1D10", muted: "#5A4630", accent: "#7A1D12", fontVar: "--font-archivo" },
    tagline: {
      es: "Conoce a los más buscados del Perú. Si los reconoces, llama gratis.",
      en: "Know Peru's most wanted. If you recognize one, call for free.",
    },
    summary: {
      es: "Los buscados del Programa de Recompensas del Mininter como carteles «Se busca», con la línea gratuita 0-800-40-007 a un toque. App no oficial.",
      en: "The people wanted by Peru's Interior Ministry Rewards Program as “Wanted” posters, with the free 0-800-40-007 hotline one tap away. Unofficial app.",
    },
    stores: [
      { store: "google-play", url: "https://play.google.com/store/apps/details?id=com.nekodojo.peruxhunter" },
      { store: "app-store", url: "https://apps.apple.com/pe/app/cazadores-per%C3%BA/id6836196201" },
    ],
    screenshot: {
      src: "/apps/peruxhunter/home.webp",
      width: 920,
      height: 1996,
      alt: {
        es: "Inicio de Cazadores Perú: línea gratuita 0-800-40-007 y los más buscados como carteles (caras y nombres pixelados)",
        en: "Cazadores Perú home: the free 0-800-40-007 hotline and the most wanted as posters (faces and names pixelated)",
      },
    },
    // The app opens these pages from AppConfig.kt (this site is the original).
    legal: {
      mode: "live",
      privacy: "2026-11-27",
      terms: "2026-11-18",
    },
    support: {
      faq: {
        es: [
          { q: "¿Cazadores Perú es una app oficial?", a: "No. Es una app independiente de Nekodojo. No está afiliada al Ministerio del Interior ni a la Policía Nacional del Perú." },
          { q: "¿De dónde salen los datos?", a: "De la web pública del Programa de Recompensas del Ministerio del Interior (recompensas.pe). La lista se actualiza cada semana y puede cambiar sin aviso: verifica siempre en recompensas.pe." },
          { q: "¿La app envía o guarda mis reportes?", a: "No. Para reportar, la app marca la línea gratuita 0-800-40-007 (o el 1818) o abre tu app de correo con el texto listo para que lo envíes tú." },
          { q: "¿Quién paga la recompensa?", a: "El Estado, después de validar la información. La app no interviene en ese proceso ni puede asegurar que proceda." },
          { q: "¿Qué significan las clases S, A, B y C?", a: "Son un sello de la app que agrupa a los buscados según el monto de la recompensa. No son una calificación oficial." },
          { q: "¿Es gratis?", a: "Sí. La app es gratuita y muestra anuncios, que ayudan a mantener el proyecto: banners en algunas pantallas y, antes de compartir un cartel, un anuncio corto que puedes aceptar. La pantalla de reporte nunca tiene anuncios." },
        ],
        en: [
          { q: "Is Cazadores Perú an official app?", a: "No. It's an independent Nekodojo app. It isn't affiliated with Peru's Ministry of the Interior or the Peruvian National Police." },
          { q: "Where does the data come from?", a: "From the public website of the Interior Ministry's Rewards Program (recompensas.pe). The list is updated every week and may change without notice: always check recompensas.pe." },
          { q: "Does the app send or store my reports?", a: "No. To report, the app dials the free 0-800-40-007 hotline (or 1818) or opens your email app with the text ready for you to send." },
          { q: "Who pays the reward?", a: "The Peruvian State, after it validates the information. The app takes no part in that process and can't promise a reward." },
          { q: "What do the S, A, B and C classes mean?", a: "They're the app's own badge, grouping wanted people by reward amount. They aren't an official rating." },
          { q: "Is it free?", a: "Yes. The app is free and shows ads, which help keep the project going: banners on some screens and, before you share a poster, a short ad you can accept. The report screen never has ads." },
        ],
      },
      dataDeletion: {
        es: [
          "Cazadores Perú no crea cuentas, así que no hay una cuenta que eliminar.",
          "Tus carteles guardados y tus preferencias viven solo en tu teléfono. Para borrarlos, quítalos desde Mis carteles, borra los datos de la app en los ajustes del sistema o desinstálala.",
          "Los datos que usa Google AdMob para mostrar anuncios los gestiona Google. Puedes cambiar tu consentimiento en Ajustes → Preferencias de anuncios (si la opción aparece en tu región) y restablecer el identificador de publicidad en los ajustes de tu teléfono.",
        ],
        en: [
          "Cazadores Perú doesn't create accounts, so there is no account to delete.",
          "Your saved posters and preferences live only on your phone. To delete them, remove them from My posters, clear the app's data in your system settings or uninstall it.",
          "The data Google AdMob uses to show ads is handled by Google. You can change your consent in Settings → Ad preferences (if the option appears in your region) and reset the advertising ID in your phone's settings.",
        ],
      },
    },
  },
  {
    slug: "anki-dojo",
    name: "Anki Dojo",
    status: "in-development",
    provisional: true,
    icon: { glyph: "語" },
    preview: { canvas: "#F5EFE4", ink: "#1F1B16", muted: "#5E554A", accent: "#B5361F", fontVar: "--font-zen-kaku" },
    tagline: { es: "Nuevas palabras. Nuevos mundos.", en: "New words. New worlds." },
    summary: {
      es: "Aprende idiomas con tarjetas de estudio y ayuda de inteligencia artificial.",
      en: "Learn languages with flashcards and help from AI.",
    },
    stores: [],
    legal: { mode: "draft" },
    support: {
      faq: {
        es: [{ q: "¿Cuándo sale Anki Dojo?", a: "Todavía no hay fecha. Únete a la lista de espera para enterarte primero." }],
        en: [{ q: "When does Anki Dojo launch?", a: "There's no date yet. Join the waitlist to hear first." }],
      },
      dataDeletion: {
        es: ["[Pendiente: se definirá antes del lanzamiento.]"],
        en: ["[Pending: to be defined before launch.]"],
      },
    },
  },
  {
    slug: "goals",
    name: "Goals",
    // Not published yet: both store links stay null until the listings are live.
    status: "in-development",
    provisional: false,
    icon: { src: "/apps/goals/logo.png" },
    preview: { canvas: "#FFF8E7", ink: "#221046", muted: "#5E5180", accent: "#B23510", fontVar: "--font-gabarito" },
    tagline: { es: "Tu meta crece contigo", en: "Your goal grows with you" },
    summary: {
      es: "Metas y hábitos con dinosaurios que cambian con tu avance real.",
      en: "Goals and habits with dinosaurs that change with your real progress.",
    },
    stores: [
      { store: "google-play", url: null },
      { store: "app-store", url: null },
    ],
    screenshot: { src: "/apps/goals/home-es.webp", width: 780, height: 1696, alt: { es: "Pantalla de inicio de Goals: un braquiosaurio y el avance de una meta de ahorro", en: "Goals home screen (in Spanish): a brachiosaurus and the progress of a savings goal" } },
    // Checked against the app's code (Goals 0.1.0); the app opens both pages.
    legal: { mode: "live", privacy: "2026-12-27", terms: "2026-12-27" },
    support: {
      faq: {
        es: [
          { q: "¿Goals ya está disponible?", a: "Todavía no. Únete a la lista de espera para enterarte cuando salga." },
          { q: "¿Dónde están mis datos?", a: "Solo en tu teléfono. No hay cuenta. Para guardar una copia, usa Ajustes → Exportar mis datos." },
          { q: "Cambié de teléfono. ¿Puedo recuperar mis metas?", a: "En iPhone, si tu copia de iCloud incluía la app, al restaurarla recuperas tus datos. En Android todavía no: la app no se incluye en la copia de Google y el archivo exportado aún no se puede importar." },
          { q: "¿Cómo restauro mi compra de Pro?", a: "En Ajustes → Suscripción → Restaurar compras, con la misma cuenta de App Store o Google Play con la que compraste." },
          { q: "¿Cómo cancelo Pro?", a: "En las suscripciones de App Store o Google Play, o desde Ajustes → Suscripción → Gestionar suscripción. Tus datos se conservan al cancelar." },
          { q: "No me llegan los recordatorios", a: "Revisa que estén activados en Ajustes → Recordatorios y que Goals tenga permiso para enviar notificaciones. En Android, el ahorro de batería puede retrasarlos unos minutos." },
          { q: "Me salté algunos días. ¿Perdí mi progreso?", a: "No. Saltarte un día nunca quita XP ni historial. Además, puedes registrar hasta 7 días atrás." },
        ],
        en: [
          { q: "Is Goals available yet?", a: "Not yet. Join the waitlist to hear when it's out." },
          { q: "Where is my data?", a: "Only on your phone. There is no account. To keep a copy, use Settings → Export my data." },
          { q: "I changed phones. Can I get my goals back?", a: "On iPhone, if your iCloud backup included the app, restoring it brings your data back. On Android, not yet: the app isn't included in Google's backup and the exported file can't be imported." },
          { q: "How do I restore my Pro purchase?", a: "In Settings → Subscription → Restore purchases, with the same App Store or Google Play account you bought it with." },
          { q: "How do I cancel Pro?", a: "In your App Store or Google Play subscriptions, or from Settings → Subscription → Manage subscription. Your data is kept when you cancel." },
          { q: "I'm not getting reminders", a: "Check that they are on in Settings → Reminders and that Goals is allowed to send notifications. On Android, battery saving can delay them a few minutes." },
          { q: "I missed a few days. Did I lose my progress?", a: "No. Missing a day never takes away XP or history. You can also log up to 7 days back." },
        ],
      },
      dataDeletion: {
        es: [
          "Tus metas, registros y notas están solo en tu teléfono: Nekodojo no guarda ninguno.",
          "Para borrarlo todo, abre Ajustes → Borrar todos los datos locales y confirma.",
          "Al desinstalar la app también se borran sus datos del teléfono. Los archivos que exportaste quedan donde los guardaste.",
          "Si compraste Goals Pro y quieres eliminar los datos de compra que guarda RevenueCat, escríbenos.",
        ],
        en: [
          "Your goals, logs and notes are only on your phone: Nekodojo keeps none of them.",
          "To delete everything, open Settings → Delete all local data and confirm.",
          "Uninstalling the app also deletes its data from the phone. Files you exported stay wherever you saved them.",
          "If you bought Goals Pro and want the purchase data held by RevenueCat deleted, write to us.",
        ],
      },
    },
  },
  {
    slug: "subtrack",
    name: "SubTrack",
    // Not published yet: both store links stay null until the listings are live.
    status: "in-development",
    // Placeholder icon (glyph) and no screenshots yet.
    provisional: true,
    icon: { glyph: "S" },
    preview: { canvas: "#0A0A0C", ink: "#F5F5F7", muted: "#9A9AA3", accent: "#32D74B", fontVar: "--font-inter" },
    tagline: { es: "Tus suscripciones, claras. Cobra tu parte.", en: "Your subscriptions, clear. Collect your share." },
    summary: {
      es: "Gestiona tus suscripciones personales y compartidas, y cobra tu parte por WhatsApp.",
      en: "Track your personal and shared subscriptions, and collect each person's share over WhatsApp.",
    },
    stores: [
      { store: "google-play", url: null },
      { store: "app-store", url: null },
    ],
    // Documents are written for Google Play's Data safety form; the app isn't public yet.
    legal: { mode: "live", privacy: "2026-11-26", terms: "2026-11-26" },
    support: {
      faq: {
        es: [
          { q: "¿SubTrack procesa pagos?", a: "No. SubTrack solo te ayuda a coordinar quién debe qué. El dinero se mueve fuera de la app, entre tú y tus miembros." },
          { q: "¿Cómo cobro por WhatsApp?", a: "La app abre WhatsApp con un mensaje ya redactado. Tú decides si lo envías; nada se envía a Nekodojo." },
          { q: "¿Necesito una cuenta?", a: "Sí, inicias sesión con tu cuenta de Google. Tus datos se guardan en tu dispositivo y se sincronizan con tu cuenta." },
          { q: "¿Tiene anuncios?", a: "No. SubTrack no tiene anuncios, analítica ni reporte de fallos de terceros." },
        ],
        en: [
          { q: "Does SubTrack process payments?", a: "No. SubTrack only helps you coordinate who owes what. Money moves outside the app, between you and your members." },
          { q: "How do I collect over WhatsApp?", a: "The app opens WhatsApp with a pre-written message. You decide whether to send it; nothing is sent to Nekodojo." },
          { q: "Do I need an account?", a: "Yes, you sign in with your Google account. Your data is stored on your device and synced to your account." },
          { q: "Does it have ads?", a: "No. SubTrack has no ads, no analytics and no third-party crash reporting." },
        ],
      },
      dataDeletion: {
        es: [
          "En la app, ve a Ajustes → Eliminar cuenta. Se borran de inmediato tu cuenta de acceso, todos los datos de tu cuenta en la nube y los datos locales del dispositivo.",
          "Si ya no tienes la app, escribe al correo de soporte de esta página y pide la eliminación de tu cuenta. La completamos en un máximo de 30 días.",
          "Cerrar sesión no borra tus datos en la nube. Hay más detalle en la página de eliminación de cuenta de SubTrack.",
        ],
        en: [
          "In the app, go to Settings → Delete account (Ajustes → Eliminar cuenta). Your sign-in account, all the cloud data of your account and the local data on the device are deleted immediately.",
          "If you no longer have the app, write to the support email on this page and ask for your account to be deleted. We complete it within 30 days.",
          "Signing out does not delete your cloud data. There is more detail on SubTrack's account deletion page.",
        ],
      },
    },
  },
  {
    slug: "cozygiftdrop",
    name: "Cozy Gift Drop",
    // Published on Google Play and the App Store (links confirmed 2026-12-27).
    status: "available",
    provisional: false,
    icon: { src: "/apps/cozygiftdrop/logo.png" },
    preview: { canvas: "#1D2246", ink: "#FFF8EE", muted: "#C3C1E0", accent: "#FFD56B", fontVar: "--font-nunito" },
    tagline: { es: "Suelta, fusiona y llena el frasco de Navidad", en: "Drop, merge and fill the holiday jar" },
    summary: {
      es: "Un juego navideño de física: suelta dulces en el frasco, une los iguales y llega al Árbol Estelar.",
      en: "A holiday physics game: drop treats into the jar, merge matching ones and reach the Starlight Tree.",
    },
    stores: [
      { store: "google-play", url: "https://play.google.com/store/apps/details?id=com.nekodojo.cozygiftdrop" },
      { store: "app-store", url: "https://apps.apple.com/pe/app/cozy-gift-drop-fusiona-dulces/id6841086317" },
    ],
    screenshot: {
      src: "/apps/cozygiftdrop/play-es.webp",
      width: 780,
      height: 1688,
      alt: {
        es: "Partida de Cozy Gift Drop con el frasco lleno de dulces en Modo Fiebre",
        en: "A Cozy Gift Drop match with treats in the jar during Fever Mode",
      },
    },
    legal: { mode: "live", privacy: "2026-12-27", terms: "2026-11-17" },
    support: {
      faq: {
        es: [
          { q: "¿Necesito una cuenta?", a: "No. Puedes jugar como invitado. Iniciar sesión con Google o Apple es opcional y sirve para publicar tu mejor puntuación en el Ranking Global." },
          { q: "¿Tiene anuncios?", a: "Sí. Hay un banner inferior y anuncios con recompensa opcionales, como Agitar o la 2ª Oportunidad." },
          { q: "¿Las monedas se compran con dinero?", a: "No. Se ganan jugando, no tienen valor monetario y no se pueden canjear ni transferir." },
          { q: "¿Puedo dejar una partida a medias?", a: "Sí. La partida se guarda en tu dispositivo y puedes continuarla desde el menú." },
        ],
        en: [
          { q: "Do I need an account?", a: "No. You can play as a guest. Signing in with Google or Apple is optional and lets you post your best score to the Global Leaderboard." },
          { q: "Does it have ads?", a: "Yes. There is a bottom banner and optional rewarded ads, such as Shake or the 2nd Chance." },
          { q: "Are coins bought with real money?", a: "No. You earn them by playing. They have no monetary value and can't be redeemed or transferred." },
          { q: "Can I leave a match halfway?", a: "Yes. The match is saved on your device and you can resume it from the menu." },
        ],
      },
      dataDeletion: {
        es: [
          "En el juego, abre Ajustes (icono de engranaje).",
          "Baja hasta Cuenta y Datos y pulsa Eliminar Cuenta, o Borrar Progreso Local si juegas como invitado.",
          "Confirma la advertencia. Si hace falta, vuelve a identificarte con Google o Apple.",
          "Si ya no tienes el juego instalado, escribe al correo de soporte de esta página.",
        ],
        en: [
          "In the game, open Settings (gear icon).",
          "Scroll to Account & Data and tap Delete Account, or Erase Local Progress if you play as a guest.",
          "Confirm the warning. If needed, verify your identity again with Google or Apple.",
          "If you no longer have the game installed, write to the support email on this page.",
        ],
      },
    },
  },
  {
    slug: "bestid",
    name: "BestID",
    // In TestFlight; both store links stay null until the listings are live.
    status: "testing",
    provisional: false,
    icon: { src: "/apps/bestid/logo.png" },
    preview: { canvas: "#FBF6EC", ink: "#2B3A36", muted: "#5A6B65", accent: "#2F7D68", fontVar: "--font-nunito" },
    tagline: { es: "La cartilla de tu mascota, en tu teléfono", en: "Your pet's vaccination card, on your phone" },
    summary: {
      es: "Guarda las vacunas y desparasitaciones de tu perro o gato con fotos de la cartilla, y te avisa cuándo toca la próxima.",
      en: "Keep your dog's or cat's vaccines and deworming with photos of the card, and get a reminder when the next one is due.",
    },
    stores: [
      { store: "google-play", url: null },
      { store: "app-store", url: null },
    ],
    // Taken from the app's privacy draft (pet-care docs/legal); legal advice on Law 29733 still pending.
    legal: { mode: "live", privacy: "2026-12-05", terms: "2026-12-05" },
    support: {
      faq: {
        es: [
          { q: "¿Necesito una cuenta?", a: "No. BestID no tiene cuenta ni servidor: todo se guarda en tu teléfono." },
          { q: "¿Tiene anuncios o compras?", a: "No. Es gratis, sin anuncios ni compras dentro de la app." },
          { q: "¿Cómo paso mis datos a otro teléfono?", a: "En Ajustes → Respaldo, toca Exportar respaldo y guarda el archivo. En el otro teléfono, toca Importar respaldo (o Tengo un respaldo en la bienvenida). Funciona entre Android e iOS." },
          { q: "¿Los avisos funcionan sin internet?", a: "Sí. Se programan en el teléfono. Revisa que BestID tenga permiso para enviar notificaciones." },
          { q: "¿Lee la cartilla sola con la foto?", a: "Todavía no. Por ahora las fotos se guardan junto a cada vacuna y los datos se registran a mano." },
        ],
        en: [
          { q: "Do I need an account?", a: "No. BestID has no account or server: everything is stored on your phone." },
          { q: "Does it have ads or purchases?", a: "No. It's free, with no ads or in-app purchases." },
          { q: "How do I move my data to another phone?", a: "In Settings → Backup, tap Export backup and save the file. On the other phone, tap Import backup (or I have a backup on the welcome screen). It works between Android and iOS." },
          { q: "Do reminders work offline?", a: "Yes. They are scheduled on the phone. Check that BestID is allowed to send notifications." },
          { q: "Does it read the card by itself from the photo?", a: "Not yet. For now the photos are saved with each vaccine and the data is entered by hand." },
        ],
      },
      dataDeletion: {
        es: [
          "Tus datos están solo en tu teléfono: Nekodojo no guarda ninguno.",
          "Para borrar los de una mascota, edítala y toca Eliminar mascota.",
          "Para borrarlo todo, abre Ajustes → Borrar todos los datos y confirma.",
          "Al desinstalar la app también se borran sus datos del teléfono. Los respaldos que exportaste quedan donde los guardaste.",
        ],
        en: [
          "Your data is only on your phone: Nekodojo keeps none of it.",
          "To delete a pet's data, edit it and tap Delete pet (Eliminar mascota).",
          "To delete everything, open Settings → Delete all data and confirm.",
          "Uninstalling the app also deletes its data from the phone. Backups you exported stay wherever you saved them.",
        ],
      },
    },
  },
  {
    slug: "rendi",
    name: "Rendi",
    // Not published yet: both store links stay null until the listings are live.
    status: "in-development",
    provisional: false,
    icon: { src: "/apps/rendi/logo.png" },
    preview: { canvas: "#0D1526", ink: "#EAEEF6", muted: "#AEB8CC", accent: "#FFB068", fontVar: "--font-inter" },
    tagline: { es: "Tus ganancias de AdMob, de un vistazo", en: "Your AdMob earnings at a glance" },
    summary: {
      es: "Revisa en el teléfono cuánto ganan tus apps con AdMob, qué cambió y cómo cerraría el mes, sin abrir la consola.",
      en: "See on your phone how much your apps earn with AdMob, what changed and where the month would end, without opening the console.",
    },
    stores: [
      { store: "google-play", url: null },
      { store: "app-store", url: null },
    ],
    screenshot: {
      src: "/apps/rendi/home-es.webp",
      width: 780,
      height: 1696,
      alt: {
        es: "Inicio de Rendi con datos de ejemplo: tus apps, ganancias de los últimos 30 días, eCPM e impresiones",
        en: "Rendi's home with sample data: your apps, earnings for the last 30 days, eCPM and impressions",
      },
    },
    legal: { mode: "live", privacy: "2026-12-23", terms: "2026-12-23" },
    support: {
      faq: {
        es: [
          { q: "¿Qué necesito para usar Rendi?", a: "Una cuenta de AdMob y la cuenta de Google con la que entras a ella. Rendi pide dos permisos de solo lectura: uno para los reportes (admob.report) y otro para la lista de tus apps (admob.readonly), que usa para mostrarlas todas con su ícono. No puede cambiar nada." },
          { q: "¿Por qué el monto de hoy es distinto al de la consola?", a: "AdMob informa con unas 4 horas de retraso y puede ajustar las ganancias hasta 48 horas después. Rendi guarda los reportes un rato para no pedirlos en cada apertura, así que puede mostrar datos un poco anteriores." },
          { q: "¿En qué moneda veo mis ganancias?", a: "En la de tu cuenta de AdMob, salvo que elijas otra en Ajustes → Moneda. La conversión la hace AdMob, no Rendi." },
          { q: "¿Nekodojo ve mis ganancias?", a: "No. Los reportes van de Google a tu teléfono y se guardan solo ahí. No tenemos servidores propios." },
          { q: "¿Qué pasa después de los 7 días de Premium?", a: "No se cobra nada: no te pedimos tarjeta. Sigues con el plan gratis, que muestra un banner de anuncio en Inicio, en Tus apps y en el detalle de cada app, o compras Premium, que no tiene anuncios." },
          { q: "¿Cómo cancelo Premium?", a: "Si tienes una suscripción, cancélala en Google Play o en el App Store, según dónde la compraste. Cerrar sesión o desinstalar la app no la cancela. El pago único no se renueva." },
          { q: "¿Rendi es de Google?", a: "No. Rendi no está afiliada a Google ni cuenta con su respaldo. AdMob es una marca de Google LLC." },
        ],
        en: [
          { q: "What do I need to use Rendi?", a: "An AdMob account and the Google account you use to access it. Rendi asks for two read-only permissions: one for the reports (admob.report) and one for the list of your apps (admob.readonly), which it uses to show them all with their icons. It can't change anything." },
          { q: "Why is today's amount different from the console?", a: "AdMob reports with about 4 hours of delay and can adjust earnings for up to 48 hours. Rendi keeps reports for a while instead of requesting them every time you open it, so it may show slightly older data." },
          { q: "Which currency are my earnings shown in?", a: "Your AdMob account's, unless you choose another in Settings → Currency. AdMob does the conversion, not Rendi." },
          { q: "Can Nekodojo see my earnings?", a: "No. Reports go from Google to your phone and are stored only there. We have no servers of our own." },
          { q: "What happens after the 7 days of Premium?", a: "Nothing is charged: we don't ask for a card. You stay on the free plan, which shows a banner ad on Home, Your apps and each app's details, or you buy Premium, which has no ads." },
          { q: "How do I cancel Premium?", a: "If you have a subscription, cancel it in Google Play or the App Store, depending on where you bought it. Signing out or uninstalling the app doesn't cancel it. The one-time purchase doesn't renew." },
          { q: "Is Rendi made by Google?", a: "No. Rendi isn't affiliated with or endorsed by Google. AdMob is a trademark of Google LLC." },
        ],
      },
      dataDeletion: {
        es: [
          "En la app, abre Ajustes → Borrar mis datos, con conexión a internet, y confirma.",
          "Se borran del teléfono los reportes y la sesión, y Rendi le pide a Google quitar su acceso a AdMob. Si no había conexión, quítalo en los ajustes de tu cuenta de Google, en las apps con acceso.",
          "Para borrar también tu historial de compras en RevenueCat, escribe al correo de soporte de esta página.",
          "Borrar tus datos no cancela una suscripción: cancélala en Google Play o en el App Store.",
        ],
        en: [
          "In the app, open Settings → Delete my data, with an internet connection, and confirm.",
          "The reports and the session are deleted from the phone, and Rendi asks Google to remove its access to AdMob. If there was no connection, remove it in your Google account settings, under apps with access.",
          "To also delete your purchase history in RevenueCat, write to the support email on this page.",
          "Deleting your data doesn't cancel a subscription: cancel it in Google Play or the App Store.",
        ],
      },
    },
  },
];

/** Texts that still start with a [Pending]/[Placeholder] marker are kept out of the page. */
export function isPlaceholder(text: string): boolean {
  return /^\[(pendiente|pending|provisional|placeholder)/i.test(text.trim());
}

/** FAQ entries ready to publish (question and answer without markers). */
export function readyFaq(items: Faq[]): Faq[] {
  return items.filter((f) => !isPlaceholder(f.q) && !isPlaceholder(f.a));
}

/** Store links that actually go somewhere. */
export function liveStores(app: AppEntry): (StoreLink & { url: string })[] {
  return app.stores.filter((s): s is StoreLink & { url: string } => !!s.url);
}

/** The store links with a campaign on the Google Play one, which passes it to the install: Play Console then counts where installs came from. */
export function campaignStores(app: AppEntry, campaign: string): StoreLink[] {
  const referrer = encodeURIComponent(`utm_source=nekodojo&utm_medium=web&utm_campaign=${campaign}`);
  return app.stores.map((s) => (s.store === "google-play" && s.url ? { ...s, url: `${s.url}&referrer=${referrer}` } : s));
}

/**
 * A published app whose page is still full of placeholders stays out of search
 * until the real content is in (same idea as the draft legal documents).
 */
export function isIndexable(app: AppEntry): boolean {
  return !(app.status === "available" && app.provisional);
}

export function getApp(slug: AppSlug): AppEntry {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app: ${slug}`);
  return app;
}

/** Most recent update of an app's legal documents. */
export function legalUpdated(legal: { privacy: string; terms: string }): string {
  return legal.privacy > legal.terms ? legal.privacy : legal.terms;
}

/** "2026-11-16" → "16 de noviembre de 2026" / "November 16, 2026"; "2026-04" → "abril de 2026". */
export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString(locale === "es" ? "es-PE" : "en-US", {
    ...(d ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const platformName = { "google-play": "Android", "app-store": "iPhone" } as const;
const storeLabel: Record<Locale, Record<StoreLink["store"], string>> = {
  es: { "google-play": "Google Play", "app-store": "App Store" },
  en: { "google-play": "Google Play", "app-store": "the App Store" },
};

/**
 * Download box copy built from `stores`, so publishing a store link updates every landing:
 * "Descárgala para Android y iPhone" / "Gratis en Google Play y App Store. La versión de Android llega pronto."
 */
export function downloadCopy(app: AppEntry, locale: Locale): { title: string; body: string } {
  const and = locale === "es" ? " y " : " and ";
  const live = liveStores(app);
  const soon = app.stores.filter((s) => !s.url).map((s) => platformName[s.store]).join(and);
  const platforms = live.map((s) => platformName[s.store]).join(and);
  const stores = live.map((s) => storeLabel[locale][s.store]).join(and);
  if (locale === "es")
    return {
      title: platforms ? `Descárgala para ${platforms}` : "Muy pronto en las tiendas",
      body: [stores && `Gratis en ${stores}.`, soon && `La versión de ${soon} llega pronto.`].filter(Boolean).join(" "),
    };
  return {
    title: platforms ? `Get it for ${platforms}` : "Coming soon to the stores",
    body: [stores && `Free on ${stores}.`, soon && `The ${soon} version is coming soon.`].filter(Boolean).join(" "),
  };
}
