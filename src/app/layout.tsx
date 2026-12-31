import type { Metadata } from "next";
import { Fraunces, Mukta } from "next/font/google";
import "./globals.css";
import { NirmaanProvider } from "@/lib/nirmaanStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MascotGuide } from "@/components/MascotGuide";
import { siteConfig } from "@/config/site";

const heading = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600"],
});

const body = Mukta({
  subsets: ["latin"],
  variable: "--font-mukta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: siteConfig.siteName,
  description: "A calm learning website for children from playgroup to 10th standard, guided by parents.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--gold-light)] focus:text-[var(--maroon)] focus:rounded-lg"
        >
          Skip to main content
        </a>
        <NirmaanProvider>
          <Navbar />
          <main id="main-content" className="flex-1 flex flex-col pb-24">
            {children}
          </main>
          <Footer />
          <MascotGuide />
        </NirmaanProvider>
      </body>
    </html>
  );
}
