import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yasi Collections | Handloom Sarees, Lehengas & Luxury Bridal Ensembles",
  description: "Curating authentic handloom sarees, Kanjeevaram silks, Banarasis, and contemporary organzas direct from India's finest generational master weavers.",
  keywords: ["sarees", "Kanjeevaram", "Banarasi silk", "bridal lehenga", "organza sarees", "boutique", "traditional Indian ladies wear"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-cream text-brand-charcoal dark:bg-brand-dark dark:text-brand-cream transition-colors duration-300">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
