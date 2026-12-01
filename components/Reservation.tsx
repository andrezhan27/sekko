"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import { reservationPaths } from "@/lib/locale";
import { useLanguage } from "./LanguageProvider";

export function Reservation({
  className = "",
  id,
  magnetic = false,
}: {
  className?: string;
  id?: string;
  magnetic?: boolean;
}) {
  const { locale, t } = useLanguage();
  const href = reservationPaths[locale];
  const contents = <><CalendarDays aria-hidden="true" size={17} strokeWidth={1.65} />{t.booking.reserve}</>;
  const classes = `button button-primary reservation-button ${className}`;

  if (magnetic) {
    return <MagneticLink id={id} href={href} className={classes}>{contents}</MagneticLink>;
  }

  return <a id={id} href={href} className={classes}>{contents}</a>;
}

function MagneticLink({ children, ...props }: { children: React.ReactNode; className: string; id?: string; href: string }) {
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const spring = { stiffness: 320, damping: 24 };
  const x = useSpring(offsetX, spring);
  const y = useSpring(offsetY, spring);

  function move(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    offsetX.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    offsetY.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
  }

  function reset() {
    offsetX.set(0);
    offsetY.set(0);
  }

  return (
    <span className="magnetic-area" onPointerMove={move} onPointerLeave={reset}>
      <motion.a {...props} style={{ x, y }}>{children}</motion.a>
    </span>
  );
}

export function FloatingReservation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroButton = document.getElementById("hero-reservation");
    const header = document.getElementById("site-header");
    const contact = document.getElementById("contactos");
    if (!heroButton || !header || !contact) return;

    const check = () => {
      setVisible(
        heroButton.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom
        && contact.getBoundingClientRect().top > window.innerHeight + 24,
      );
    };

    const heroObserver = new IntersectionObserver(check, {
      rootMargin: `-${header.offsetHeight}px 0px 0px`,
    });
    const contactObserver = new IntersectionObserver(check, { rootMargin: "0px 0px 24px" });
    heroObserver.observe(heroButton);
    contactObserver.observe(contact);
    window.addEventListener("resize", check);
    check();

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return visible && <div className="floating-reservation"><Reservation /></div>;
}
