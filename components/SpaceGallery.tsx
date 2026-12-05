import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { platterPhotos, spacePhotos } from "@/lib/photos";
import { dictionary } from "@/lib/translations";
import { SectionHeading } from "./SectionHeading";

const galleries = [
  { className: "space-gallery", photos: spacePhotos, sizes: "(min-width: 96rem) 450px, (min-width: 53rem) 30vw, 46vw" },
  { className: "space-gallery space-gallery-platters", photos: platterPhotos, sizes: "(min-width: 96rem) 335px, (min-width: 53rem) 23vw, 46vw" },
];

export function SpaceGallery({ locale }: { locale: Locale }) {
  const { space: t } = dictionary[locale];

  return (
    <section id="espaco" className="space-section section-pad shell @container" tabIndex={-1} aria-labelledby="space-title">
      <SectionHeading id="space-title" title={t.title} intro={t.intro} />
      {galleries.map(({ className, photos, sizes }) => (
        <ul className={className} key={className}>
          {photos.map((photo) => (
            <li className="photo-frame space-photo" key={photo.file}>
              <Image src={`/images/${photo.file}`} alt={photo.alt[locale]} fill sizes={sizes} />
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
