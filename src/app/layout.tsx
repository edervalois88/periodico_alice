import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google"; // Added serif font
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif", // Distinct variable for headings
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Museo Banco de México - Tarea Escolar",
  description: "Visita virtual y reportaje por Alice Luna Valois Del Valle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="luxury" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${playfair.variable} antialiased font-sans min-h-screen bg-base-200 text-base-content selection:bg-primary selection:text-primary-content`}
      >
        {children}
      </body>
    </html>
  );
}
