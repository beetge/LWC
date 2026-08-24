import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap"
});

export const metadata: Metadata = {
  title: "LWC | Limitless Wealth Creation",
  description:
    "Premium trading education, market support, community, and member tools for disciplined trader development.",
  metadataBase: new URL("https://lwc.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${plusJakarta.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
