import localFont from "next/font/local";

export const gabarito = localFont({
  src: "./files/gabarito-latin-wght-normal.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-gabarito",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
