import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie, localePaths, reservationPaths } from "@/lib/locale";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const requestedLanguage = url.searchParams.get("lang");

  if (url.pathname === reservationPaths.pt) {
    if (requestedLanguage !== "en") return NextResponse.next();
    url.pathname = "/en/reservation";
    return NextResponse.rewrite(url);
  }

  if (requestedLanguage && isLocale(requestedLanguage)) {
    url.pathname = localePaths[requestedLanguage];
    url.searchParams.delete("lang");
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    response.cookies.set(localeCookie, requestedLanguage, {
      path: "/",
      maxAge: 31_536_000,
      sameSite: "lax",
      secure: url.protocol === "https:",
    });
    return response;
  }

  if (url.pathname === "/" && request.cookies.get(localeCookie)?.value === "en") {
    url.pathname = localePaths.en;
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  return NextResponse.next();
}

export const config = { matcher: ["/", "/en", "/reservation"] };
