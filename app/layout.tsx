import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from '@/app/providers';
import '@/styles/globals.css';

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ida Bagus Dwi Putra Purnawa — Full Stack Web Developer",
  description: "Portofolio Ida Bagus Dwi Putra Purnawa, Full Stack Web Developer di Bali yang berfokus pada aplikasi bisnis, ERP, dan integrasi sistem.",
  icons: {
    icon: "/favicon.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geist.variable} ${mono.variable}`} suppressHydrationWarning>
      <body
        className="antialiased"
      >
        <Providers>
          {children}
        </Providers>

      </body>
    </html>
  );
}
