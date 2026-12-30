import type { Locale } from "@/app/i18n/dictionaries";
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

export default function PortfolioDocument({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  return (
    <html lang={locale} className={`${geist.variable} ${mono.variable}`} suppressHydrationWarning>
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
