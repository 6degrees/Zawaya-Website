import { Alexandria, Poppins } from "next/font/google";

// Brand guide 4.1 — English: Poppins (Light, Regular, Medium)
export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

// Brand guide 4.2 — Arabic: Alexandria (Light, Regular, Medium). Arabic is the primary language.
export const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500"],
});

export const fontVariables = `${poppins.variable} ${alexandria.variable}`;
