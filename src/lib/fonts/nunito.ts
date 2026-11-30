import localFont from "next/font/local";

export const nunito = localFont({
  // shortcut: full TTF (132 KB), replace it with a Latin woff2 subset when fonttools is available.
  src: "./files/nunito-800-normal.ttf",
  weight: "800",
  style: "normal",
  variable: "--font-nunito",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
