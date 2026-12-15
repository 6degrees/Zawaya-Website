import type { Metadata } from "next";
import { Alexandria, Poppins } from "next/font/google";
import "./globals.css";
import SplashIntro from "@/components/SplashIntro";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://6degrees.github.io/Zawaya-Website"),
  title: {
    default: "Zawaya Advisory",
    template: "%s | Zawaya Advisory",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${alexandria.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SplashIntro />
        {children}
      </body>
    </html>
  );
}