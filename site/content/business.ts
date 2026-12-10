/**
 * THE single source of business data for the site.
 * Components and pages import from here only — never from a gym file directly.
 * The profile is chosen at build time by the GYM env var (see next.config.mjs).
 */
import profile from "@gym-profile";
import type { GymProfile } from "./types";

export type { GymProfile } from "./types";

export const business: GymProfile = profile;

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_ORIGIN || business.siteOrigin).replace(/\/$/, "");
/** Absolute site root, e.g. https://devcognix27007.github.io/aayush-fitness27 */
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
/** Forms post here when set; otherwise they open WhatsApp with a prefilled message. */
export const API_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT || business.integrations.apiEndpoint || "";
export const ACCENT = business.accent || "#FF5A1F";

export const visitCta = business.copy.freeTrialConfirmed ? business.copy.ctaVisitFree : business.copy.ctaVisit;
export const confirmedProgrammes = business.programmes.filter((p) => p.confirmed);
export const verifiedTrainers = business.trainers.filter((t) => t.verified);
export const consentedTestimonials = business.testimonials.filter((t) => t.consent);
