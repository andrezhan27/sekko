import { ArrowRight, MapPin } from "lucide-react";
import { getImageProps } from "next/image";
import type { Locale } from "@/lib/locale";
import { dictionary } from "@/lib/translations";
import { Reservation } from "./Reservation";

export function Hero({ locale }: { locale: Locale }) {
  const { hero: t, meta } = dictionary[locale];
  const common = { alt: meta.image, sizes: "100vw" };
  const { props: { srcSet: desktop } } = getImageProps({
    ...common,
    src: "/images/hero-desktop.png",
    width: 1672,
    height: 941,
    quality: 85,
  });
  const { props: mobile } = getImageProps({
    ...common,
    src: "/images/hero-mobile.png",
    width: 941,
    height: 1672,
    quality: 75,
    fetchPriority: "high",
  });

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <picture className="hero-picture">
        <source media="(min-width: 48rem)" srcSet={desktop} sizes="100vw" width={1672} height={941} />
        <img {...mobile} alt={meta.image} loading="eager" />
      </picture>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-location">
            <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{t.location}</span>
          </p>
          <h1 id="hero-title">Sekko Sushi</h1>
          <p className="hero-tagline">{t.tagline}</p>
          <div className="hero-actions">
            <Reservation id="hero-reservation" magnetic />
            <a className="button button-outline prices-button" href="#precos">
              {t.prices}
              <ArrowRight className="hero-prices-arrow" size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
