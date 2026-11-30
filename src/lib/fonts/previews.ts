import localFont from "next/font/local";

/*
 * App display fonts as the studio uses them: only to preview each identity on the
 * catalog cards. Same files and variable names as the app fonts, but not preloaded,
 * so studio pages don't download four extra font files up front.
 */
export const playfairPreview = localFont({
  src: "./files/playfair-display-latin-wght-normal.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const nunitoPreview = localFont({
  src: "./files/nunito-800-normal.ttf",
  weight: "800",
  style: "normal",
  variable: "--font-nunito",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const outfitPreview = localFont({
  src: [
    { path: "./files/outfit-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./files/outfit-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const soraPreview = localFont({
  src: [
    { path: "./files/sora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./files/sora-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sora",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const poppinsPreview = localFont({
  src: [
    { path: "./files/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./files/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export const archivoPreview = localFont({
  src: "./files/archivo-latin-wght-wdth-normal.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "70% 100%" }],
  fallback: ["system-ui", "sans-serif"],
});
