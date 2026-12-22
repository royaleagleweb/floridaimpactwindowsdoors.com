import { DM_Sans, Fraunces } from "next/font/google";

/** Display serif for headings. Optical size tracks the rendered size. */
export const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  adjustFontFallback: true,
  preload: true,
});

/** Body and UI sans. */
export const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  adjustFontFallback: true,
  preload: true,
});
