import type { Locale } from "@/i18n/config";

/*
 * Texts of the Goals landing. Checked against the app (Goals 0.1.0) and its store listing, December 2026.
 * The scenes in public/apps/goals/*.svg come from docs/design/goals-dinosaurio.html in the goals repo.
 */
const es = {
  meta: {
    title: "Goals — Metas y hábitos que crecen contigo",
    description: "App de metas y hábitos donde cada meta es un dinosaurio que cambia con tu avance real. Sin cuenta y sin anuncios. Próximamente en Android y iPhone.",
  },
  nav: [
    { href: "#dinosaurios", label: "Dinosaurios" },
    { href: "#progreso", label: "Progreso" },
    { href: "#planes", label: "Gratis y Pro" },
    { href: "#lista", label: "Lista de espera" },
  ],
  title: "Tu meta crece contigo.",
  lead: "Goals es una app de metas y hábitos. Cada meta es un dinosaurio que cambia con tu avance real, no con los días que abres la app.",
  sceneAlt: "Un braquiosaurio junto a una pared de roca con tres marcas: 1500, 2500 y 4000. Su cabeza está en 2650 USD y ya pasó dos.",
  herdLink: "Ver los dinosaurios",
  herdTitle: "Cada meta, su dinosaurio.",
  herdLead: "Empieza como un huevo y nace con tu primera sesión. Después, lo que cambia es tu resultado.",
  herd: [
    { img: "brachiosaurus", title: "Un número que sube", body: "Ahorrar, leer o correr más. El cuello del braquiosaurio crece hasta tu marca.", alt: "Braquiosaurio con el cuello a dos tercios de su altura" },
    { img: "elasmosaurus", title: "Un número que baja", body: "Una deuda, por ejemplo. El elasmosaurio nada más hondo cuanto menos debes.", alt: "Elasmosaurio nadando bajo las olas" },
    { img: "stegosaurus", title: "Un proyecto por hitos", body: "Lanzar tu portafolio o sacar un título. Tus hitos llenan las placas del estegosaurio.", alt: "Estegosaurio con tres de sus cinco placas llenas" },
    { img: "parasaurolophus", title: "Cómo te sientes", body: "Dormir mejor o tener más energía. Tu nota del 1 al 10 llena la cresta del parasaurolofo.", alt: "Parasaurolofo con la cresta casi llena" },
  ],
  resultsTitle: "¿Tu esfuerzo da resultado?",
  resultsLead: "Goals mide tres cosas por separado. Así ves si lo que haces está funcionando o si toca cambiar el plan.",
  measures: [
    { title: "Constancia", body: "Con qué frecuencia cumples tu plan." },
    { title: "Esfuerzo", body: "Cuánto tiempo y trabajo inviertes." },
    { title: "Resultado", body: "Cómo avanza de verdad el número que te importa." },
  ],
  resultsNote: "Con tu ritmo reciente, también estima cuándo llegarás.",
  resultsAlt: "Pantalla de Goals con constancia 21 de 23, 21 sesiones y +2650 USD, un gráfico de ocho semanas y una estimación de un mes",
  weekTitle: "Cada sesión deja una huella.",
  weekLead: "Registras con un toque. Al completar la semana, tu dinosaurio ruge «¡goal!». Al cerrarla con tu revisión, guardas una postal.",
  weekAlt: "Pantalla de Goals con la semana completa: el braquiosaurio celebra y dice ¡goal! sobre tres huellas",
  hardTitle: "Un día difícil también cuenta.",
  hard: [
    { title: "Haz lo mínimo", body: "Cada actividad tiene una versión corta. En un mal día, 5 minutos también suman." },
    { title: "Sáltate un día", body: "No pierdes avance ni XP. Puedes registrar hasta 7 días atrás." },
    { title: "Desaparece un tiempo", body: "Tu dinosaurio duerme y te espera justo donde lo dejaste." },
  ],
  plansTitle: "Gratis y Pro",
  freeTitle: "Gratis",
  free: ["Hasta 3 metas activas", "Dinosaurios, XP, niveles y logros", "Recordatorios y revisión semanal", "30 días de análisis", "Exportar tus datos en JSON"],
  proTitle: "Pro",
  pro: ["Metas activas sin límite", "Sugerencias y estimaciones en todas las metas", "Simulaciones «¿y si…?»", "Historial completo y reporte mensual", "Temas premium y exportación CSV"],
  plansNote: "Pro será una suscripción opcional, mensual o anual. Verás el precio en la app antes de comprar.",
  privacyTitle: "Tus metas se quedan en tu teléfono.",
  privacy: "Sin cuenta, sin anuncios y sin rastreo. Nekodojo no recibe tus metas, tus notas ni tus reflexiones.",
  privacyLink: "Leer la política de privacidad",
  waitTitle: "Avísame cuando salga",
  waitBody: "Goals todavía no está en las tiendas. Deja tu correo y te escribimos en el lanzamiento.",
  sample: "Capturas de la app con datos de ejemplo.",
};

export type GoalsContent = typeof es;

const en: GoalsContent = {
  meta: {
    title: "Goals — Goals and habits that grow with you",
    description: "A goal and habit app where every goal is a dinosaur that changes with your real progress. No account and no ads. Coming soon to Android and iPhone.",
  },
  nav: [
    { href: "#dinosaurios", label: "Dinosaurs" },
    { href: "#progreso", label: "Progress" },
    { href: "#planes", label: "Free and Pro" },
    { href: "#lista", label: "Waitlist" },
  ],
  title: "Your goal grows with you.",
  lead: "Goals is an app for goals and habits. Every goal is a dinosaur that changes with your real progress, not with the days you open the app.",
  sceneAlt: "A brachiosaurus next to a rock wall with three marks: 1500, 2500 and 4000. Its head is at 2650 USD, past two of them.",
  herdLink: "See the dinosaurs",
  herdTitle: "Every goal, its own dinosaur.",
  herdLead: "It starts as an egg and hatches with your first session. After that, what changes it is your result.",
  herd: [
    { img: "brachiosaurus", title: "A number that goes up", body: "Saving, reading or running more. The brachiosaurus's neck grows up to your mark.", alt: "Brachiosaurus with its neck two thirds of the way up" },
    { img: "elasmosaurus", title: "A number that goes down", body: "A debt, for example. The less you owe, the deeper the elasmosaurus swims.", alt: "Elasmosaurus swimming under the waves" },
    { img: "stegosaurus", title: "A project with milestones", body: "Launching your portfolio or finishing a degree. Your milestones fill the stegosaurus's plates.", alt: "Stegosaurus with three of its five plates filled" },
    { img: "parasaurolophus", title: "How you feel", body: "Sleeping better or having more energy. Your score from 1 to 10 fills the parasaurolophus's crest.", alt: "Parasaurolophus with its crest almost full" },
  ],
  resultsTitle: "Is your effort working?",
  resultsLead: "Goals measures three things separately. That way you can see whether what you do is working or the plan needs a change.",
  measures: [
    { title: "Consistency", body: "How often you follow your plan." },
    { title: "Effort", body: "How much time and work you put in." },
    { title: "Result", body: "How the number you care about really moves." },
  ],
  resultsNote: "It also estimates when you'll get there at your recent pace.",
  resultsAlt: "Goals screen with consistency 21 of 23, 21 sessions and +2650 USD, an eight-week chart and an estimate of one month",
  weekTitle: "Every session leaves a footprint.",
  weekLead: "You log it with one tap. When you complete the week, your dinosaur roars “goal!”. When you close it with your review, you keep a postcard.",
  weekAlt: "Goals screen with a complete week: the brachiosaurus celebrates and says goal! above three footprints",
  hardTitle: "Hard days count too.",
  hard: [
    { title: "Do the minimum", body: "Every activity has a short version. On a bad day, 5 minutes still count." },
    { title: "Skip a day", body: "You don't lose progress or XP. You can log up to 7 days back." },
    { title: "Disappear for a while", body: "Your dinosaur sleeps and waits right where you left it." },
  ],
  plansTitle: "Free and Pro",
  freeTitle: "Free",
  free: ["Up to 3 active goals", "Dinosaurs, XP, levels and achievements", "Reminders and weekly review", "30 days of insights", "Export your data as JSON"],
  proTitle: "Pro",
  pro: ["Unlimited active goals", "Suggestions and estimates on every goal", "“What if…?” simulations", "Full history and monthly report", "Premium themes and CSV export"],
  plansNote: "Pro will be an optional subscription, monthly or yearly. You'll see the price in the app before you buy.",
  privacyTitle: "Your goals stay on your phone.",
  privacy: "No account, no ads and no tracking. Nekodojo never receives your goals, notes or reflections.",
  privacyLink: "Read the privacy policy",
  waitTitle: "Tell me when it's out",
  waitBody: "Goals isn't in the stores yet. Leave your email and we'll write when it launches.",
  sample: "App screenshots with sample data.",
};

export const goalsContent: Record<Locale, GoalsContent> = { es, en };
