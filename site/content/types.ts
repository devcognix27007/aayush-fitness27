/**
 * GymProfile — every business-specific value for one gym lives in a profile
 * file under content/gyms/<slug>.ts. Components and pages read ONLY from
 * content/business.ts (which re-exports the selected profile), so the same
 * codebase can be rebuilt for any gym:  GYM=<slug> BASE_PATH=/<slug> npm run build
 */

export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export interface HoursRow {
  /** Label shown on the site, e.g. "Mon – Sat" */
  label: string;
  /** Days covered (used for JSON-LD). Empty + closed=true for closed days. */
  days: Day[];
  /** 24h "HH:MM" */
  opens?: string;
  closes?: string;
  closed?: boolean;
}

export interface Programme {
  slug: string;
  name: string;
  /** true = publicly listed/verified service; false = shown but needs owner confirmation */
  confirmed: boolean;
  short: string;
  /** Longer intro paragraph for the detail page */
  intro: string;
  /** "What a session can include" bullets — describe activities, never promise outcomes */
  includes: string[];
  /** Who it suits */
  suitedFor: string[];
  /** Image path relative to /public, e.g. /images/barbell.webp */
  image: string;
  imageAlt: string;
}

export interface MembershipOption {
  name: string;
  blurb: string;
  /** Leave undefined to show "Enquire for current pricing". Only set verified prices. */
  price?: string;
  highlight?: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  /** true for AI/stock placeholders — renders a "Representative image" label */
  representative: boolean;
  /** layout hint for masonry */
  tall?: boolean;
}

export interface Trainer {
  name: string;
  role: string;
  bio: string;
  image?: string;
  /** Must be true before a trainer is shown publicly */
  verified: boolean;
}

export interface Testimonial {
  name: string;
  quote: string;
  /** Written consent captured from the member */
  consent: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMins: number;
  /** Drafts are published with a visible "Draft — pending owner review" label */
  draft: boolean;
  image: string;
  imageAlt: string;
  /** Simple block content: paragraphs, h2 headings and bullet lists */
  body: Array<{ h2: string } | { p: string } | { ul: string[] }>;
}

export interface GymProfile {
  slug: string;
  /** When true: slim "Demo website prepared for …" banner + robots noindex */
  demo: boolean;
  /** Who prepared the demo (banner + footer credit) */
  agency: { name: string; url?: string };

  name: string;
  shortName: string;
  /** Two-part wordmark, e.g. ["AAYUSH", "FITNESS"] — second part renders in the accent */
  logoText: [string, string];
  tagline: string;
  description: string;

  /** Site origin for canonical URLs (no trailing slash). basePath comes from BASE_PATH env. */
  siteOrigin: string;

  /** Accent colour hex (optional, defaults to #FF5A1F) */
  accent?: string;

  address: {
    street: string;
    locality: string; // neighbourhood
    city: string;
    region: string;
    postalCode: string;
    country: string; // ISO, e.g. IN
    /** Extra line from the listing, shown in small print */
    note?: string;
  };
  geo?: { lat: number; lng: number };
  /** Search text used for Google Maps embed + directions */
  mapsQuery: string;

  phone: { display: string; e164: string; ownerToConfirm?: boolean };
  /** Digits only incl. country code, used for wa.me links */
  whatsapp: string;
  /** Omit when unknown: the site shows "Email: to be confirmed" and drops every mailto link. */
  email?: string;

  hours: HoursRow[];
  hoursNote?: string;

  socials: { instagram?: string; facebook?: string; youtube?: string };

  /** Optional — the whole rating block hides when missing */
  rating?: { value: number; count: number; countPlus?: boolean; source: string; url: string; asOf: string };

  seo: {
    city: string;
    keywords: string[];
    titleSuffix: string;
  };

  copy: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSub: string;
    ctaJoin: string;
    ctaVisit: string;
    /** When true, the visit CTA/form speaks of a FREE trial. Only enable once the gym confirms it. */
    freeTrialConfirmed: boolean;
    ctaVisitFree: string;
    finalHeadline: string;
    finalPrimary: string;
    finalSecondary: string;
    aboutLead: string;
    aboutBody: string[];
    values: Array<{ title: string; text: string }>;
    ptIntro: string;
    ptPoints: Array<{ title: string; text: string }>;
  };

  programmes: Programme[];
  memberships: MembershipOption[];
  membershipNote: string;
  trainers: Trainer[];
  testimonials: Testimonial[];
  gallery: GalleryImage[];
  heroImage: string;
  heroImageAlt: string;
  ogImage: string;
  blog: BlogPost[];

  integrations: {
    /** When set (or NEXT_PUBLIC_API_ENDPOINT), forms POST here instead of opening WhatsApp. */
    apiEndpoint?: string;
  };

  legal: { lastUpdated: string; jurisdiction: string };
}
