import type { Locale } from "@/i18n/config";
import { BANK_YEAR, MTC_EXAM, type CategorySlug } from "@/lib/mtc";
import type { SignKind } from "@/lib/mtc-server";

/**
 * Copy for the pages that answer a specific search: practice exam per license (simulacro/[categoria])
 * and road signs (senales-de-transito). Facts about licenses come from the official question bank,
 * gob.pe or the license regulation (DS 007-2016-MTC, changed by DS 012-2022-MTC for the B-IIb) and say so; the fees and steps are left to gob.pe.
 */
const { questions: N, minutes: M, pass: P } = MTC_EXAM;

/**
 * Licenses with their own practice page, and the bank questions shown as samples.
 * The A-II and A-III banks repeat the A-I questions, so pages for them would be near copies.
 */
export const PRACTICE_PAGES = {
  "a-i": [31, 35, 72, 100, 199],
  "b-iib": [76, 39, 80, 198, 59],
} as const satisfies Partial<Record<CategorySlug, readonly number[]>>;
export type PracticeSlug = keyof typeof PRACTICE_PAGES;
export const isPracticeSlug = (slug: string): slug is PracticeSlug => slug in PRACTICE_PAGES;

/** Official procedure for class B licenses. */
export const MOTO_SOURCE = "https://www.gob.pe/22059-obtener-licencia-de-conducir-para-motos-y-mototaxis";

/** Resolución Directoral 004-2020-MTC/18: the banks approved for class B, in a municipality's copy (the MTC's own page only opens in a browser). */
export const MOTO_BANK_2020 = "https://munipalpa.gob.pe/balotario/balotario.pdf";

type Faq = { q: string; a: string };
type Practice = { title: string; description: string; crumb: string; h1: string; lead: string; about: string; faq: Faq[] };

const es = {
  practice: {
    start: "Empezar el simulacro",
    train: "Practicar sin reloj",
    insideTitle: "Qué entra en el examen",
    inside: (total: number, images: number) =>
      `El simulacro toma ${N} preguntas al azar de un balotario de ${total}. ${images} de ellas traen imagen.`,
    samplesTitle: "Preguntas de muestra",
    samplesLead: "Salen del balotario oficial. Responde primero y luego mira la solución.",
    show: "Ver respuesta",
    bank: (total: number) => `Ver las ${total} preguntas con respuestas`,
    signs: "Repasar las señales de tránsito",
    guide: "Cómo es el examen y qué necesitas",
    moto: "Trámite oficial de la licencia de moto en gob.pe",
    faqTitle: "Preguntas frecuentes",
    pages: {
      "a-i": {
        title: `Simulacro MTC A1 ${BANK_YEAR} gratis: ${N} preguntas del examen A-I`,
        description: `Haz el simulacro del examen de reglas para el brevete A1 (A-I): ${N} preguntas del balotario oficial, ${M} minutos y ${P} correctas para aprobar. Gratis y sin registro.`,
        crumb: "Simulacro A-I",
        h1: "Simulacro MTC A1 (A-I) para autos",
        lead: `Practica el examen de reglas del brevete A-I como el real: ${N} preguntas, ${M} minutos y ${P} correctas para aprobar. Gratis y sin registro.`,
        about: "La licencia A-I es para autos y camionetas de uso particular. Buena parte de su balotario son señales: qué significa cada una y qué debes hacer al verla.",
        faq: [
          { q: "¿Cuántas preguntas tiene el simulacro A-I?", a: `${N} preguntas al azar del balotario oficial A-I, con ${M} minutos para responderlas. Es el mismo formato del simulador oficial del MTC.` },
          { q: "¿Con cuántas correctas apruebo?", a: `Con ${P} de ${N}. Al terminar ves tu nota y la respuesta correcta de cada pregunta.` },
          { q: "¿Salen las mismas preguntas en cada intento?", a: "No. Cada simulacro elige preguntas al azar y las que fallas quedan guardadas en tu navegador para que las repases aparte." },
          { q: "¿Me sirve para la licencia A-II o A-III?", a: "En parte. Esas licencias suman materias específicas, como transporte de personas o mecánica. Elige tu categoría en el simulador para practicar con su balotario." },
        ],
      },
      "b-iib": {
        title: "Simulacro de examen de moto B-IIb del MTC gratis",
        description: `Haz el simulacro del examen de reglas para la licencia de moto B-IIb (B2B): ${N} preguntas, ${M} minutos y ${P} correctas para aprobar. Gratis y sin registro.`,
        crumb: "Simulacro de moto B-IIb",
        h1: "Simulacro de examen de moto B-IIb",
        lead: `Practica el examen de reglas para tu licencia de moto B-IIb (B2B): ${N} preguntas, ${M} minutos y ${P} correctas para aprobar. Gratis y sin registro.`,
        about: "La licencia B-IIb es para motocicletas, también con sidecar. Buena parte de su balotario son señales y reglas de tránsito. También pregunta por el casco, la postura y el frenado en moto, el SOAT y la licencia por puntos.",
        faq: [
          { q: "¿El examen de moto es igual al de auto?", a: "El formato es el mismo y la mayoría de las preguntas están también en el A1, el de autos. El balotario de moto suma otras, como el uso del casco, cuántas personas puedes llevar y cómo frenar." },
          { q: "¿Con cuántas correctas apruebo?", a: `Con ${P} de ${N}, en ${M} minutos como máximo.` },
          { q: "¿Qué puedo manejar con la B-IIb?", a: "Según el reglamento de licencias, motos, motos con sidecar y cuatriciclos (categorías L3, L4 y L7), para uso particular o para llevar mercancías. También lo que permite la B-IIa, como las bicimotos. Para mototaxi la licencia es la B-IIc." },
          { q: "¿Qué edad y estudios piden?", a: "18 años como mínimo. El reglamento de licencias de 2016 pedía también primaria completa, y hay municipalidades que no la mencionan en su lista. Confirma los requisitos y el costo en la tuya antes de tu trámite." },
          { q: "¿Cuánto dura la licencia de moto?", a: "5 años, según gob.pe. Después tienes que revalidarla." },
        ],
      },
    } as Record<PracticeSlug, Practice>,
  },
  signs: {
    title: "Señales de tránsito del Perú: significado y código",
    description: (n: number) => `${n} señales de tránsito del balotario del MTC con su imagen, código y significado: reglamentarias, preventivas e informativas. Practica gratis para tu examen.`,
    crumb: "Señales de tránsito",
    h1: "Señales de tránsito del Perú y su significado",
    lead: (n: number) => `Estas son ${n} señales que el MTC pregunta en el examen de reglas, con su código y el significado que da por correcto el balotario oficial.`,
    jump: "Tipos de señales",
    start: "Practicar para el examen A-I",
    count: (n: number) => (n === 1 ? "1 señal" : `${n} señales`),
    alt: (code: string, meaning: string) => `Señal ${code}: ${meaning}`,
    kinds: {
      R: { tab: "Reglamentarias", title: "Señales reglamentarias", body: "También se llaman reguladoras. Indican una prohibición, una restricción o una limitación en el uso de la vía. Su código empieza con R." },
      P: { tab: "Preventivas", title: "Señales preventivas", body: "Advierten de un peligro en la vía y de qué tipo es. Por lo general tienen forma de rombo. Su código empieza con P." },
      I: { tab: "Informativas", title: "Señales informativas", body: "Identifican las vías y guían al conductor con la información que puede necesitar. Su código empieza con I." },
    } as Record<SignKind, { tab: string; title: string; body: string }>,
    note: "Los significados están copiados del balotario A-I. No es la lista completa de señales del Perú: el manual del MTC tiene más.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Cuáles son los tres tipos de señales verticales?", a: "Reglamentarias o reguladoras, preventivas e informativas. Es una de las preguntas del balotario oficial." },
      { q: "¿Qué forma tienen las señales preventivas?", a: "Por lo general, romboidal." },
      { q: "¿Qué forma tiene la señal de PARE?", a: "Es un octágono. Frente a ella debes parar por completo, ceder el paso a quienes tengan preferencia y luego continuar con precaución." },
      { q: "¿Salen señales en el examen del brevete?", a: "Sí. El balotario A-I pregunta por todas las señales de esta página. Cada examen toma 40 preguntas al azar, así que la cantidad de señales cambia." },
    ] as Faq[],
  },
  hub: { title: "Practica por tema", moto: "Moto (B-IIb)", car: "Auto (A-I)", signs: "Señales de tránsito" },
};

export type SearchContent = typeof es;

const en: SearchContent = {
  practice: {
    start: "Start the practice exam",
    train: "Practice without a clock",
    insideTitle: "What's on the test",
    inside: (total, images) => `The practice exam draws ${N} random questions from a bank of ${total}. ${images} of them have a picture.`,
    samplesTitle: "Sample questions",
    samplesLead: "Taken from the official bank, in Spanish like the real test. Answer first, then check the solution.",
    show: "Show answer",
    bank: (total) => `See all ${total} questions with answers`,
    signs: "Review the road signs",
    guide: "How the test works and what you need",
    moto: "Official motorcycle license procedure on gob.pe",
    faqTitle: "Frequently asked questions",
    pages: {
      "a-i": {
        title: `Peru A1 (A-I) license practice exam ${BANK_YEAR}: ${N} free MTC questions`,
        description: `Take a practice exam for Peru's A-I car license: ${N} questions from the official MTC bank, ${M} minutes and ${P} right answers to pass. Free, no sign-up.`,
        crumb: "A-I practice exam",
        h1: "Practice exam for Peru's A1 (A-I) car license",
        lead: `Practice the A-I rules test like the real one: ${N} questions, ${M} minutes and ${P} right answers to pass. Free, no sign-up.`,
        about: "The A-I license is for private cars and pickups. A good part of its question bank is road signs: what each one means and what to do when you see it.",
        faq: [
          { q: "How many questions are on the A-I practice exam?", a: `${N} random questions from the official A-I bank, with ${M} minutes to answer them. It's the same format as the MTC's official simulator.` },
          { q: "How many do I need to pass?", a: `${P} out of ${N}. When you finish you see your score and the right answer to every question.` },
          { q: "Do I get the same questions every time?", a: "No. Each practice exam draws random questions, and the ones you miss are saved in your browser so you can review them on their own." },
          { q: "Does it work for the A-II or A-III license?", a: "In part. Those licenses add specific subjects, such as passenger transport or mechanics. Pick your category in the simulator to practice with its bank." },
        ],
      },
      "b-iib": {
        title: "Peru B-IIb motorcycle license practice exam, free",
        description: `Take a practice exam for Peru's B-IIb (B2B) motorcycle license: ${N} questions, ${M} minutes and ${P} right answers to pass. Free, no sign-up.`,
        crumb: "B-IIb motorcycle practice exam",
        h1: "Practice exam for Peru's B-IIb motorcycle license",
        lead: `Practice the rules test for your B-IIb (B2B) motorcycle license: ${N} questions, ${M} minutes and ${P} right answers to pass. Free, no sign-up.`,
        about: "The B-IIb license is for motorcycles, including with a sidecar. A good part of its question bank is road signs and traffic rules. It also asks about helmets, riding position and braking, SOAT insurance and the license points system.",
        faq: [
          { q: "Is the motorcycle test the same as the car test?", a: "The format is the same, and most of the questions are also in the A1 bank, for cars. The motorcycle bank adds others, such as wearing a helmet, how many people you can carry and how to brake." },
          { q: "How many do I need to pass?", a: `${P} out of ${N}, in at most ${M} minutes.` },
          { q: "What can I ride with the B-IIb?", a: "According to the license regulation, motorcycles, motorcycles with a sidecar and quadricycles (categories L3, L4 and L7), for private use or to carry goods. It also covers what the B-IIa allows, such as mopeds. For a motorcycle taxi, the license is the B-IIc." },
          { q: "What age and schooling do they ask for?", a: "At least 18 years old. The 2016 license regulation also asked for completed primary school, and some municipalities don't mention it in their list. Confirm the requirements and the fee with yours before you apply." },
          { q: "How long does the motorcycle license last?", a: "5 years, according to gob.pe. After that you have to renew it." },
        ],
      },
    },
  },
  signs: {
    title: "Peru road signs: codes and meanings",
    description: (n) => `${n} road signs from Peru's MTC question bank with their picture, code and meaning in Spanish: regulatory, warning and informational. Practice free for your test.`,
    crumb: "Road signs",
    h1: "Peru's road signs and what they mean",
    lead: (n) => `These are ${n} signs the MTC asks about in the rules test, with their code and the meaning the official bank marks as right. Meanings are in Spanish, like the real test.`,
    jump: "Types of signs",
    start: "Practice for the A-I test",
    count: (n) => (n === 1 ? "1 sign" : `${n} signs`),
    alt: (code, meaning) => `Sign ${code}: ${meaning}`,
    kinds: {
      R: { tab: "Regulatory", title: "Regulatory signs (reglamentarias)", body: "They show a prohibition, a restriction or a limit on how the road is used. Their code starts with R." },
      P: { tab: "Warning", title: "Warning signs (preventivas)", body: "They warn of a danger on the road and what kind it is. Most are diamond-shaped. Their code starts with P." },
      I: { tab: "Informational", title: "Informational signs (informativas)", body: "They identify roads and guide drivers with information they may need. Their code starts with I." },
    },
    note: "The meanings are copied from the A-I question bank. This isn't every road sign in Peru: the MTC's manual has more.",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "What are the three types of vertical signs?", a: "Regulatory, warning and informational. It's one of the questions in the official bank." },
      { q: "What shape are warning signs?", a: "Diamond-shaped, in general." },
      { q: "What shape is the PARE (stop) sign?", a: "An octagon. You must come to a full stop, give way to whoever has priority and then continue with care." },
      { q: "Are there signs on the driving test?", a: "Yes. The A-I bank asks about every sign on this page. Each test draws 40 random questions, so the number of signs changes." },
    ],
  },
  hub: { title: "Practice by topic", moto: "Motorcycle (B-IIb)", car: "Car (A-I)", signs: "Road signs" },
};

export const searchContent: Record<Locale, SearchContent> = { es, en };
