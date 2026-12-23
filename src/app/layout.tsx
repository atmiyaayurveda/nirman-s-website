import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { NirmaanProvider } from "@/lib/nirmaanStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MascotWidget } from "@/components/MascotWidget";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const serifFont = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Nirmaan's Website: Playgroup to 10th Standard Learning & Games",
  description:
    "Educational games, 30 interactive Playbooks, custom lesson game builder, virtual science labs, and a 5-stage family Planner & Tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} ${serifFont.variable}`}>
      <body className="antialiased bg-[#fffff0] text-[#001f3f] min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#f5b700] focus:text-[#001f3f] focus:rounded-lg focus:text-sm focus:font-bold"
        >
          Skip to main content
        </a>
        <NirmaanProvider>
          <Navbar />
          <main id="main-content" className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <MascotWidget />
        </NirmaanProvider>
      </body>
    </html>
  );
}
