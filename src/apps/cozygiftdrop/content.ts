import type { Locale } from "@/i18n/config";

/** Names, order and rules come from the game code (items.ts, christmas.ts, dailyChallenges.ts, translations.ts). */
export const cozyContent = {
  es: {
    nav: [{ href: "#dulces", label: "Los dulces" }, { href: "#como-se-juega", label: "Cómo se juega" }, { href: "#lista", label: "Lista de espera" }],
    soon: "Próximamente.",
    playAlt: "Partida en Modo Fiebre con dulces apilados en el frasco",
    comboAlt: "Aviso de combo 8x durante una partida",
    chainTitle: "Once dulces hasta el Árbol Estelar",
    chainLead: "Dos iguales se convierten en el siguiente. Solo los cinco primeros caen desde arriba; el resto lo consigues fusionando.",
    items: ["Caramelo Menta", "Gomita de Menta", "Galleta Estrella", "Chocolate Caliente", "Esfera Dulce", "Galleta Jengibre", "Cascabel", "Regalo con Lazo", "Bola de Nieve", "Mini Santa", "Árbol Estelar"],
    howTitle: "Cómo se juega",
    how: [
      { title: "Apunta y suelta", body: "Desliza para apuntar y suelta para dejar caer el dulce. También puedes deslizar hacia abajo para una caída instantánea." },
      { title: "Encadena combos", body: "Fusiona en menos de 3 segundos para subir el multiplicador y llenar la barra del Modo Fiebre, que da puntos x2." },
      { title: "No llenes el frasco", body: "La partida termina si se desborda. Agitar y Congelar te ayudan a ganar espacio y tiempo." },
    ],
    extrasTitle: "Tu frasco, tu récord",
    extras: [
      { title: "Reto diario y racha", body: "Completa el reto del día, gana monedas y mantén la racha para mejorar tus regalos." },
      { title: "Decora el frasco", body: "Cuatro temas visuales y hasta 12 stickers pegados en el cristal, con monedas que ganas jugando." },
      { title: "Ranking Global", body: "Juega como invitado o inicia sesión con Google o Apple para publicar tu mejor puntuación." },
      { title: "Comparte tu partida", body: "Guarda o comparte la repetición y la tarjeta con tu puntuación." },
    ],
    waitTitle: "Avísame cuando salga",
    waitBody: "Cozy Gift Drop todavía no está en las tiendas. Deja tu correo y te escribimos en el lanzamiento.",
  },
  en: {
    nav: [{ href: "#dulces", label: "The treats" }, { href: "#como-se-juega", label: "How to play" }, { href: "#lista", label: "Waitlist" }],
    soon: "Coming soon.",
    playAlt: "A match in Fever Mode with treats piled up in the jar",
    comboAlt: "A 5x combo alert during a match",
    chainTitle: "Eleven treats to the Starlight Tree",
    chainLead: "Two of a kind become the next one. Only the first five drop from above; you get the rest by merging.",
    items: ["Peppermint Drop", "Mint Gumdrop", "Star Cookie", "Cozy Cocoa", "Candy Bauble", "Ginger Buddy", "Jingle Bell", "Ribbon Gift", "Snow Globe", "Mini Santa", "Starlight Tree"],
    howTitle: "How to play",
    how: [
      { title: "Aim and drop", body: "Slide to aim and release to drop the treat. You can also swipe down for an instant drop." },
      { title: "Chain combos", body: "Merge within 3 seconds to raise your multiplier and fill the bar for Fever Mode, which gives 2x points." },
      { title: "Don't fill the jar", body: "The match ends if it overflows. Shake and Freeze help you win space and time." },
    ],
    extrasTitle: "Your jar, your record",
    extras: [
      { title: "Daily challenge and streak", body: "Finish the daily challenge, earn coins and keep your streak to improve your gifts." },
      { title: "Decorate the jar", body: "Four visual themes and up to 12 stickers pinned to the glass, with coins you earn by playing." },
      { title: "Global Leaderboard", body: "Play as a guest, or sign in with Google or Apple to post your best score." },
      { title: "Share your match", body: "Save or share the replay and a card with your score." },
    ],
    waitTitle: "Tell me when it's out",
    waitBody: "Cozy Gift Drop isn't in the stores yet. Leave your email and we'll write when it launches.",
  },
} satisfies Record<Locale, unknown>;
