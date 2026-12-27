import localFont from "next/font/local";

/*
 * App display fonts as the studio uses them: only to preview each identity on the
 * catalog cards. Same variable names as the app fonts, but not preloaded and cut down to
 * the basic alphabet and the weights the cards use (see files/README.md).
 * Anki Dojo's font is left out while its card is not published: its icon is a kanji,
 * which the Latin file does not have.
 */
export const playfairPreview = localFont({
  src: "./files/playfair-display-basic-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const nunitoPreview = localFont({
  src: "./files/nunito-latin-800-normal.woff2",
  weight: "800",
  style: "normal",
  variable: "--font-nunito",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const outfitPreview = localFont({
  src: [
    { path: "./files/outfit-basic-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./files/outfit-basic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const gabaritoPreview = localFont({
  src: "./files/gabarito-basic-700-normal.woff2",
  weight: "700",
  style: "normal",
  variable: "--font-gabarito",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const poppinsPreview = localFont({
  src: [
    { path: "./files/poppins-basic-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./files/poppins-basic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const archivoPreview = localFont({
  src: "./files/archivo-basic-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});
