import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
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

export const metadata: Metadata = {
  title: "FintechX – AI Finance & Investment Platform",
  description:
    "Optimize your investments with AI-driven analysis, real-time tracking, and intelligent recommendations.",
  openGraph: {
    title: "FintechX – AI Finance & Investment Platform",
    description:
      "Optimize your investments with AI-driven analysis, real-time tracking, and intelligent recommendations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
