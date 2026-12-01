import type { Locale } from "@/lib/locale";
import { restaurant } from "@/lib/restaurant";
import { dictionary } from "@/lib/translations";
import { Navbar } from "./Navbar";

export function ReservationPage({ locale }: { locale: Locale }) {
  const { booking } = dictionary[locale];

  return (
    <div className="reservation-page">
      <Navbar reservationPage />
      <main id="conteudo" tabIndex={-1}>
        <h1 className="sr-only">{booking.title}</h1>
        <iframe
          className="block h-full w-full border-0"
          loading="eager"
          src={restaurant.reservationWidgetUrl}
          title={booking.title}
        />
      </main>
    </div>
  );
}
