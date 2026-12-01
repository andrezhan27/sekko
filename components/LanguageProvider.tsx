"use client";

import { createContext, useContext, type MouseEvent, type ReactNode } from "react";
import { languageTags, localeCookie, localePaths, locales, reservationPaths, type Locale } from "@/lib/locale";
import { dictionary } from "@/lib/translations";

const LanguageContext = createContext<Locale>("pt");

export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LanguageContext.Provider value={locale}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const locale = useContext(LanguageContext);
  return { locale, t: dictionary[locale] };
}

function rememberLanguage(language: Locale) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${localeCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function LanguageToggle({ reservationPage = false }: { reservationPage?: boolean }) {
  const { locale, t } = useLanguage();

  function selectLanguage(event: MouseEvent<HTMLAnchorElement>, language: Locale) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    rememberLanguage(language);
    if (language === locale) return;

    if (reservationPage) {
      window.location.assign(reservationPaths[language]);
      return;
    }

    // Preserve an explicit section link, including while its scroll is still moving.
    const anchor = window.location.hash;
    if (anchor) {
      window.location.assign(localePaths[language] + anchor);
      return;
    }

    const readingLine = window.innerHeight * 0.3;
    const sections = document.querySelectorAll<HTMLElement>("main > section[id], footer[id]");
    const current = Array.from(sections).find((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    });
    const hash = current && current.id !== "inicio" ? `#${current.id}` : "";
    window.location.assign(localePaths[language] + hash);
  }

  return (
    <div className="language-toggle" role="group" aria-label={t.nav.language}>
      {locales.map((language) => (
        <a
          key={language}
          href={reservationPage ? reservationPaths[language] : `${localePaths[language]}?lang=${language}`}
          lang={languageTags[language]}
          hrefLang={languageTags[language]}
          aria-current={locale === language ? "page" : undefined}
          aria-label={language === "pt" ? "Português" : "English"}
          onClick={(event) => selectLanguage(event, language)}
        >
          {language.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
