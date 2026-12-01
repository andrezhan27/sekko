import "server-only";
import { restaurant } from "@/lib/restaurant";

export type LegalLinks = {
  terms: string | null;
  privacy: string | null;
};

const emptyLegalLinks: LegalLinks = { terms: null, privacy: null };

function publicUrl(value: unknown) {
  if (typeof value !== "string") return null;
  const url = URL.parse(value.trim());
  if (!url || url.username || url.password) return null;
  if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  return null;
}

export function getSiteOrigin() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = publicUrl(process.env.SITE_URL) ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
  return new URL(url).origin;
}

export async function getRestaurantLegalLinks(): Promise<LegalLinks> {
  const projectUrl = process.env.SUPABASE_URL?.trim();
  const apiKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!projectUrl || !apiKey) return emptyLegalLinks;

  try {
    const endpoint = new URL("/rest/v1/restaurants", projectUrl);
    endpoint.search = new URLSearchParams({
      select: "terms_and_conditions_url,privacy_policy_url",
      id: `eq.${restaurant.id}`,
      limit: "1",
    }).toString();

    const response = await fetch(endpoint, {
      headers: { apikey: apiKey },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return emptyLegalLinks;
    const rows: { terms_and_conditions_url?: unknown; privacy_policy_url?: unknown }[] = await response.json();
    return {
      terms: publicUrl(rows[0]?.terms_and_conditions_url),
      privacy: publicUrl(rows[0]?.privacy_policy_url),
    };
  } catch {
    return emptyLegalLinks;
  }
}
