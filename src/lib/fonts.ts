import localFont from "next/font/local";

/** Las mismas fuentes que usa el juego (licencia OFL, en src/assets/fonts). */
export const titleFont = localFont({
  src: "../assets/fonts/Cinzel-Variable.ttf",
  variable: "--font-title",
  display: "swap",
  weight: "400 900",
});

export const bodyFont = localFont({
  src: "../assets/fonts/SourceSans3-Variable.ttf",
  variable: "--font-body",
  display: "swap",
  weight: "200 900",
});
