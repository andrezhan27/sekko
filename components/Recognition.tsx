import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { links } from "@/lib/restaurant";
import { dictionary } from "@/lib/translations";
import { SectionHeading } from "./SectionHeading";

export function Recognition({ locale }: { locale: Locale }) {
  const { recognition: t } = dictionary[locale];

  return (
    <section id="reconhecimento" className="recognition-section section-pad" tabIndex={-1} aria-labelledby="recognition-title">
      <div className="shell @container">
        <SectionHeading id="recognition-title" title={t.title} />
        <div className="recognition-grid grid @min-[46rem]:grid-cols-2">
          <figure className="recognition-card">
            <span className="recognition-photo">
              <Image fill sizes="(min-width: 64rem) 180px, 36vw" src="/images/celebrity.jpg" alt={t.pedroPhoto} />
            </span>
            <figcaption>
              <h3>{t.pedro}</h3>
              <a href={links.pedro} target="_blank" rel="noopener noreferrer">{t.pedroLink}</a>
            </figcaption>
          </figure>
          <figure className="recognition-card">
            <span className="recognition-photo">
              <Image fill sizes="(min-width: 64rem) 180px, 36vw" quality={90} src="/images/restaurant-guru.png" alt={t.guruPhoto} />
            </span>
            <figcaption>
              <h3>{t.guru}</h3>
              <a href={links.guru} target="_blank" rel="noopener noreferrer">{t.guruLink}</a>
              <a href="/images/restaurant-guru.png" target="_blank" rel="noopener noreferrer">{t.certificate}</a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
