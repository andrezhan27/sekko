import { ReservationPage } from "@/components/ReservationPage";
import { localeMetadata } from "../../../locale-document";

export const metadata = localeMetadata("en", "reservation");

export default function Page() {
  return <ReservationPage locale="en" />;
}
