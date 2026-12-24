/**
 * Business facts for Palm Beach Bee Removal: the single source of truth.
 * Facts come only from business-info.md. Never add a claim here that the client
 * hasn't given (licence, insurance, ratings, response guarantees, job counts).
 */
export const BUSINESS = {
  name: "Palm Beach Bee Removal",
  owner: "Iam Hedendal",
  /** The owner's established beekeeping business (Delray Beach CRA, 2023: established 2020). */
  parentBrand: "Florida Honey Bees",
  parentFounded: 2020,
  /** Phone. Swap here if the client sets up a masked tracking number. */
  phone: "561-572-6202",
  phoneE164: "+15615726202",
  /** Quote-form recipient. Empty until the client sends it (the form then asks people to call). */
  email: "" as string,
  /** Google Business Profile URL. Empty until the client sends it (the name then links to Contact). */
  gmbUrl: "" as string,
  address: {
    street: "103 Lake Drive Ext.",
    city: "Boynton Beach",
    state: "FL",
    zip: "33435",
  },
  /** Badge logo, served from public/. */
  logo: "/B-badge.png",
  county: "Palm Beach County",
  hoursLabel: "Open 24 hours, 7 days a week, 365 days a year",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.palmbeachbeeremoval.com",
} as const;

export const telHref = `tel:${BUSINESS.phoneE164}`;
export const smsHref = `sms:${BUSINESS.phoneE164}`;
export const fullAddress = `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.state} ${BUSINESS.address.zip}`;
