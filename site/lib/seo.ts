import type { Metadata } from "next";
import { business } from "@/content/business";
import { absUrl } from "./paths";

export function pageMeta(opts: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const url = absUrl(opts.path);
  const title = opts.absoluteTitle ? opts.title : `${opts.title} | ${business.seo.titleSuffix}`;
  const img = absUrl("/").replace(/\/$/, "") + (opts.image || business.ogImage);
  return {
    title: { absolute: title },
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description: opts.description,
      siteName: business.name,
      locale: "en_IN",
      images: [{ url: img, width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: "summary_large_image", title, description: opts.description, images: [img] },
  };
}

export function localBusinessJsonLd() {
  const b = business;
  const days = b.hours.filter((h) => !h.closed);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["ExerciseGym", "LocalBusiness"],
    "@id": absUrl("/") + "#gym",
    name: b.name,
    description: b.description,
    url: absUrl("/"),
    image: absUrl("/").replace(/\/$/, "") + b.heroImage,
    logo: absUrl("/").replace(/\/$/, "") + "/logo.svg",
    telephone: b.phone.e164,
    ...(b.email ? { email: b.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${b.address.street}, ${b.address.locality}`,
      addressLocality: b.address.city,
      addressRegion: b.address.region,
      postalCode: b.address.postalCode,
      addressCountry: b.address.country,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapsQuery)}`,
    openingHoursSpecification: days.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: Object.values(b.socials).filter(Boolean),
  };
  if (b.geo) data.geo = { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng };
  return data;
}
