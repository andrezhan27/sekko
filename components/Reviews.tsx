import { Star } from "lucide-react";
import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { reviews } from "@/lib/reviews";
import { dictionary } from "@/lib/translations";
import { Carousel } from "./Carousel";
import { SectionHeading } from "./SectionHeading";

export function Reviews({ locale }: { locale: Locale }) {
  const { reviews: t } = dictionary[locale];

  return (
    <section id="avaliacoes" className="reviews-section section-pad" tabIndex={-1} aria-labelledby="reviews-title">
      <div className="shell">
        <Carousel
          id="review-carousel"
          kind="reviews"
          heading={<SectionHeading id="reviews-title" title={t.title} />}
          photo={
            <Image
              className="review-photo"
              src="/images/reviews-section.png"
              alt={t.photo}
              width={1448}
              height={1086}
              sizes="(min-width: 62rem) 56rem, 92vw"
            />
          }
          lanes={[{
            label: t.title,
            speed: 20,
            items: reviews.map((review) => (
              <li className="review-card" key={review.firstName}>
                <figure>
                  <div className="review-card-top">
                    <div className="review-stars" role="img" aria-label={t.stars}>
                      {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={13} fill="currentColor" aria-hidden="true" />)}
                    </div>
                    <Image src="/brands/google-g.webp" alt="Google" width={17} height={17} unoptimized />
                  </div>
                  <blockquote>“{review.quote[locale]}”</blockquote>
                  <figcaption>{review.firstName}</figcaption>
                </figure>
              </li>
            )),
          }]}
        />
      </div>
    </section>
  );
}
