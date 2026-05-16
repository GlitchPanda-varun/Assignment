import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MMMUT — Madan Mohan Malaviya University of Technology, Gorakhpur",
  description:
    "Madan Mohan Malaviya University of Technology, Gorakhpur — A premier state university offering B.Tech, M.Tech, MBA, MCA, and Ph.D. programmes. NIRF #60 in Engineering. Established 1962.",
  keywords: [
    "MMMUT",
    "Gorakhpur",
    "Engineering",
    "University",
    "B.Tech",
    "NIRF",
    "Placements",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
