import { ReservationPage } from "@/components/ReservationPage";
import { localeMetadata } from "../../locale-document";

export const metadata = localeMetadata("pt", "reservation");

export default function Page() {
  return <ReservationPage locale="pt" />;
}
