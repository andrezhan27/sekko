import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/LanguageProvider";
import { languageTags, localePaths, reservationPaths, type Locale } from "@/lib/locale";
import { getSiteOrigin } from "@/lib/server";
import { dictionary } from "@/lib/translations";
import "./globals.css";

const displayFont = localFont({
  src: "./fonts/cormorant.woff2",
  variable: "--font-heading",
  weight: "400 600",
  display: "swap",
});

const bodyFont = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});

export const viewport: Viewport = { viewportFit: "cover" };

export function localeMetadata(locale: Locale, page: "home" | "reservation" = "home"): Metadata {
  const { booking, meta } = dictionary[locale];
  const { description, image } = meta;
  const title = page === "reservation" ? booking.title : meta.title;
  const paths = page === "reservation" ? reservationPaths : localePaths;
  const opposite = locale === "pt" ? "en" : "pt";
  const socialLocales = { pt: "pt_PT", en: "en_GB" };
  const socialImage = { url: "/images/hero-desktop.png", width: 1672, height: 941, alt: image };

  return {
    metadataBase: new URL(getSiteOrigin()),
    title,
    description,
    icons: { icon: { url: "/brands/sekko-icon.png", sizes: "96x96", type: "image/png" } },
    alternates: {
      canonical: paths[locale],
      languages: { "pt-PT": paths.pt, en: paths.en, "x-default": paths.pt },
    },
    openGraph: {
      type: "website",
      siteName: "Sekko Sushi",
      url: paths[locale],
      locale: socialLocales[locale],
      alternateLocale: socialLocales[opposite],
      title,
      description,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

export function LocaleDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={languageTags[locale]} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <LanguageProvider locale={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
