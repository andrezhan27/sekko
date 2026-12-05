import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { menuPhotos } from "@/lib/photos";
import { dictionary } from "@/lib/translations";
import { Carousel } from "./Carousel";
import { SectionHeading } from "./SectionHeading";

export function MenuGallery({ locale }: { locale: Locale }) {
  const { nav, menu: t } = dictionary[locale];

  return (
    <section id="menu" className="menu-section section-pad" tabIndex={-1} aria-labelledby="menu-title">
      <Carousel
        id="food-carousel"
        kind="food"
        heading={<SectionHeading id="menu-title" label={nav.menu} title={t.title} intro={t.intro} />}
        lanes={menuPhotos.map((photos, row) => ({
          label: t.rows[row],
          speed: 25,
          stagger: row === 0 ? 0 : 0.53,
          items: photos.map((photo) => (
            <li className="food-photo photo-frame" key={photo.file}>
              <Image
                src={`/images/menu/webp/${photo.file}`}
                alt={photo.alt[locale]}
                fill
                sizes="(max-width: 57.3rem) 13.75rem, (min-width: 91.7rem) 22rem, 24vw"
                draggable={false}
              />
            </li>
          )),
        }))}
      />
    </section>
  );
}
