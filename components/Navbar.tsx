"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localePaths } from "@/lib/locale";
import { sections } from "@/lib/translations";
import { Brand } from "./Brand";
import { LanguageToggle, useLanguage } from "./LanguageProvider";
import { Reservation } from "./Reservation";

export function Navbar({ reservationPage = false }: { reservationPage?: boolean }) {
  const { locale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>();
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reservationPage) return;

    const targets = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.max(header.current?.getBoundingClientRect().bottom ?? 0, window.innerHeight * 0.28);
      const current = targets.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      setActiveSection(current?.id);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [reservationPage]);

  useEffect(() => {
    if (!open) return;

    const desktop = matchMedia("(min-width: 68rem)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };

    desktop.addEventListener("change", onDesktop);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const MenuIcon = open ? X : Menu;
  const home = reservationPage ? (locale === "pt" ? "/?lang=pt" : localePaths.en) : "";

  return (
    <>
      <a className="skip-link" href="#conteudo">{t.nav.skip}</a>
      <header className="site-header" id="site-header" ref={header}>
        <div className="header-inner shell">
          <Brand label={`Sekko Sushi · ${t.nav.home}`} href={`${home}#inicio`} />
          <nav className="desktop-nav" aria-label={t.nav.main}>
            {sections.map(({ id, key }) => (
              <a key={id} href={`${home}#${id}`} aria-current={activeSection === id ? "location" : undefined}>{t.nav[key]}</a>
            ))}
          </nav>
          <div className="header-controls">
            <LanguageToggle reservationPage={reservationPage} />
            {!reservationPage && <Reservation className="header-reservation" />}
            <button
              type="button"
              className="icon-button mobile-toggle"
              ref={trigger}
              aria-label={open ? t.nav.close : t.nav.open}
              aria-controls="mobile-nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <MenuIcon aria-hidden="true" size={22} strokeWidth={1.6} />
            </button>
          </div>
        </div>
        <nav id="mobile-nav" className="mobile-nav" hidden={!open} aria-label={t.nav.main}>
          <ul className="shell">
            {sections.map(({ id, key }) => (
              <li key={id}>
                <a onClick={() => setOpen(false)} href={`${home}#${id}`} aria-current={activeSection === id ? "location" : undefined}>{t.nav[key]}</a>
              </li>
            ))}
            {!reservationPage && <li><Reservation /></li>}
          </ul>
        </nav>
      </header>
    </>
  );
}
