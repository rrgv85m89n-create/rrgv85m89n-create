import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Snackbar Marcouch | De lekkerste Kapsalon in Amsterdam Noord",
  description: "Bestel de beste kapsalon, burgers en snacks bij Snackbar Marcouch in Amsterdam Noord. Snel bezorgd of afhalen op de Kamperfoelieweg 90.",
  keywords: ["Snackbar Amsterdam Noord", "Kapsalon Amsterdam Noord", "Snackbar Marcouch", "Beste kapsalon Amsterdam", "Fast food Amsterdam"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
