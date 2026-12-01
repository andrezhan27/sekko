import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SpaceGallery } from "@/components/SpaceGallery";
import { MenuGallery } from "@/components/MenuGallery";
import { Pricing } from "@/components/Pricing";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Recognition } from "@/components/Recognition";
import { Footer } from "@/components/Footer";
import { FloatingReservation } from "@/components/Reservation";
import { localePaths, type Locale } from "@/lib/locale";
import { restaurant } from "@/lib/restaurant";
import { getRestaurantLegalLinks, getSiteOrigin } from "@/lib/server";
import { dictionary } from "@/lib/translations";

export async function HomePage({ locale }: { locale: Locale }) {
  const legalLinks = await getRestaurantLegalLinks();
  const origin = getSiteOrigin();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": new URL("/#restaurant", origin).href,
    name: restaurant.name,
    description: dictionary[locale].meta.description,
    url: new URL(localePaths[locale], origin).href,
    image: new URL("/images/hero-desktop.png", origin).href,
    servesCuisine: "Sushi",
    telephone: restaurant.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.street,
      postalCode: restaurant.postalCode,
      addressLocality: restaurant.city,
      addressCountry: "PT",
    },
    openingHoursSpecification: restaurant.hours.map(({ opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens,
      closes,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Hero locale={locale} />
        <SpaceGallery locale={locale} />
        <MenuGallery locale={locale} />
        <Pricing locale={locale} />
        <Reviews locale={locale} />
        <Contact locale={locale} />
        <Recognition locale={locale} />
      </main>
      <Footer locale={locale} legal={legalLinks} />
      <FloatingReservation />
    </>
  );
}
