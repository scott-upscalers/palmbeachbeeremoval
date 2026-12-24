import { AREAS } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { MEDIA } from "@/content/media";
import type { Faq } from "@/content/services";

type Json = Record<string, unknown>;

export const abs = (path: string) => new URL(path, BUSINESS.siteUrl).toString();

const BUSINESS_ID = abs("/#business");
const PERSON_ID = abs("/about#iam-hedendal");

const address = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.address.street,
  addressLocality: BUSINESS.address.city,
  addressRegion: BUSINESS.address.state,
  postalCode: BUSINESS.address.zip,
  addressCountry: "US",
};

const gmb = BUSINESS.gmbUrl ? { sameAs: [BUSINESS.gmbUrl], hasMap: BUSINESS.gmbUrl } : {};

/** Sitewide LocalBusiness (live bee removal is not extermination, so not PestControl). */
export function localBusiness(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    description:
      "Live honey bee removal, swarm collection, beehive and honeycomb removal and bee proofing across Palm Beach County, Florida. Open 24/7.",
    url: abs("/"),
    telephone: BUSINESS.phoneE164,
    address,
    logo: abs(BUSINESS.logo),
    image: abs("/opengraph-image"),
    founder: { "@id": PERSON_ID },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Palm Beach County, FL" },
      ...AREAS.map((a) => ({ "@type": "City", name: `${a.name}, FL` })),
    ],
    ...gmb,
  };
}

export function person(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: BUSINESS.owner,
    jobTitle: "Beekeeper and founder",
    worksFor: { "@id": BUSINESS_ID },
    affiliation: { "@type": "Organization", name: BUSINESS.parentBrand, foundingDate: String(BUSINESS.parentFounded) },
    subjectOf: MEDIA.map((m) => ({
      "@type": m.kind === "editorial" ? "Article" : "CreativeWork",
      headline: m.headline,
      url: m.url,
      ...(m.date ? { datePublished: m.date } : {}),
      publisher: { "@type": "Organization", name: m.outlet },
    })),
  };
}

export function service(name: string, description: string, path: string, areaName?: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: abs(path),
    serviceType: name,
    provider: { "@id": BUSINESS_ID },
    areaServed: areaName
      ? { "@type": "City", name: `${areaName}, FL` }
      : { "@type": "AdministrativeArea", name: "Palm Beach County, FL" },
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

