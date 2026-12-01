import type { Locale } from "@/lib/locale";
import { directionsUrl, links, restaurant, telephoneHref } from "@/lib/restaurant";
import type { LegalLinks } from "@/lib/server";
import { dictionary, sections } from "@/lib/translations";
import { Brand } from "./Brand";
import { Reservation } from "./Reservation";

export function Footer({ locale, legal }: { locale: Locale; legal: LegalLinks }) {
  const { footer: t, nav } = dictionary[locale];

  return (
    <footer className="site-footer" id="rodape" tabIndex={-1}>
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand size={57} label={`Sekko Sushi · ${nav.home}`} />
            <p>{t.tagline}</p>
          </div>
          <address>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              {restaurant.street}<br />{restaurant.postalCode} {restaurant.city}
            </a>
            <a href={telephoneHref}>{restaurant.phone}</a>
          </address>
          <nav aria-label={nav.footer}>
            {sections.map(({ id, key }) => <a key={id} href={`#${id}`}>{nav[key]}</a>)}
          </nav>
          <Reservation />
        </div>
        <div className="footer-legal">
          <a href={links.complaints} target="_blank" rel="noopener noreferrer">{t.complaints}</a>
          {legal.terms && <a href={legal.terms} target="_blank" rel="noopener noreferrer">{t.terms}</a>}
          {legal.privacy && <a href={legal.privacy} target="_blank" rel="noopener noreferrer">{t.privacy}</a>}
        </div>
        <div className="footer-bottom">
          <p>{t.copyright}</p>
          <a href={links.intelis} target="_blank" rel="noopener noreferrer">{t.powered}</a>
        </div>
      </div>
    </footer>
  );
}
