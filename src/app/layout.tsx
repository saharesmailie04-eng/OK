import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Geist } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pawth – Pet Care Platform",
  description:
    "The all-in-one pet care platform — track health, vet visits, and daily routines with AI-powered insights.",
  openGraph: {
    title: "Pawth – Pet Care Platform",
    description:
      "The all-in-one pet care platform — track health, vet visits, and daily routines with AI-powered insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${geist.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
