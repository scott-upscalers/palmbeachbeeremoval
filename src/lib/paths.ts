/** Every internal URL in one place (the site uses trailing slashes). */
export const PATHS = {
  home: "/",
  services: "/services/",
  service: (slug: string) => `/services/${slug}/`,
  areas: "/service-areas/",
  area: (slug: string) => `/service-areas/${slug}/`,
  cost: "/bee-removal-cost/",
  guides: "/guides/",
  guide: (slug: string) => `/guides/${slug}/`,
  media: "/in-the-media/",
  about: "/about/",
  faq: "/faq/",
  contact: "/contact/",
  quote: "/contact/#quote",
} as const;
