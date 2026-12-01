import type { ReactNode } from "react";
import { LocaleDocument, localeMetadata } from "../locale-document";

export const metadata = localeMetadata("pt");
export { viewport } from "../locale-document";

export default function Layout({ children }: { children: ReactNode }) {
  return <LocaleDocument locale="pt">{children}</LocaleDocument>;
}
