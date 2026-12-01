import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { spacePhotos } from "@/lib/photos";
import { dictionary } from "@/lib/translations";
import { SectionHeading } from "./SectionHeading";

export function SpaceGallery({ locale }: { locale: Locale }) {
  const { space: t } = dictionary[locale];

  return (
    <section id="espaco" className="space-section section-pad shell @container" tabIndex={-1} aria-labelledby="space-title">
      <SectionHeading id="space-title" title={t.title} intro={t.intro} />
      <ul className="space-gallery">
        {spacePhotos.map((photo, index) => (
          <li className="photo-frame space-photo" key={photo.file}>
            <Image
              src={`/images/${photo.file}`}
              alt={photo.alt[locale]}
              fill
              sizes={index === 0
                ? "(min-width: 88rem) 690px, (min-width: 64rem) 53vw, 92vw"
                : "(min-width: 88rem) 410px, (min-width: 64rem) 32vw, 46vw"}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
