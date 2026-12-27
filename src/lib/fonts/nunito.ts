import localFont from "next/font/local";

export const nunito = localFont({
  src: "./files/nunito-latin-800-normal.woff2",
  weight: "800",
  style: "normal",
  variable: "--font-nunito",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
