import { Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { address, directionsUrl, links, mapEmbedUrl, restaurant, telephoneHref } from "@/lib/restaurant";
import { dictionary } from "@/lib/translations";
import { SectionHeading } from "./SectionHeading";

export function Contact({ locale }: { locale: Locale }) {
  const { contact: t } = dictionary[locale];

  return (
    <section id="contactos" className="contact-section section-pad shell @container" tabIndex={-1} aria-labelledby="contact-title">
      <SectionHeading id="contact-title" title={t.title} />
      <div className="contact-layout">
        <div className="contact-details">
          <dl className="contact-list">
            <div>
              <MapPin aria-hidden="true" size={20} strokeWidth={1.5} />
              <dt>{t.address}</dt>
              <dd><address>{address}</address><a href={directionsUrl} target="_blank" rel="noopener noreferrer">{t.directions}</a></dd>
            </div>
            <div>
              <Phone aria-hidden="true" size={19} strokeWidth={1.5} />
              <dt>{t.phone}</dt>
              <dd><a href={telephoneHref}>{restaurant.phone}</a></dd>
            </div>
            <div>
              <Clock aria-hidden="true" size={20} strokeWidth={1.5} />
              <dt>{t.hours}</dt>
              <dd>
                <div>{t.days}</div>
                <div className="hours">
                  {restaurant.hours.map(({ opens, closes }) => (
                    <span key={opens}><time dateTime={opens}>{opens}</time>–<time dateTime={closes}>{closes}</time></span>
                  ))}
                </div>
                <div className="contact-closed">{t.closed}</div>
              </dd>
            </div>
          </dl>
          <div className="delivery">
            <p>{t.delivery}</p>
            <div className="delivery-links">
              {([
                ["uber-eats", "Uber Eats", links.uber, t.uber],
                ["glovo", "Glovo", links.glovo, t.glovo],
              ] as const).map(([file, name, href, label]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Image src={`/brands/${file}.webp`} width={28} height={28} alt="" unoptimized />
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title={t.map}
            src={mapEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            width={640}
            height={440}
          />
        </div>
      </div>
    </section>
  );
}
