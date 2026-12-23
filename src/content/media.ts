/**
 * "In the Media": data-driven, so new coverage is one entry here.
 * Every entry below was checked against the live source page on 2026-12-23.
 * Publication names only: no logos, spreads or photos until the publisher gives permission.
 * Not yet listed (no working link verified): Delray Beach Magazine (Dec 2026 feature),
 * City & Shore (Feb 2024), Sun Sentinel. Add them once the client sends the links.
 */
export type MediaKind = "editorial" | "education" | "community";

export interface MediaItem {
  slug: string;
  kind: MediaKind;
  outlet: string;
  headline: string;
  /** ISO date the source was published or the event took place, when the source gives one. */
  date?: string;
  /** Human date shown on the page. */
  dateLabel: string;
  /** Our own short summary, not text copied from the source. */
  summary: string;
  url: string;
  /** Optional short quote from Iam Hedendal, under 15 words. */
  quote?: string;
}

export const MEDIA_KINDS: Record<MediaKind, { eyebrow: string; title: string; blurb: string }> = {
  editorial: {
    eyebrow: "In the press",
    title: "Editorial coverage",
    blurb: "Independent stories and interviews written by journalists and magazines.",
  },
  education: {
    eyebrow: "Talks",
    title: "Talks & education",
    blurb: "Public talks where Iam teaches residents how to help honey bees.",
  },
  community: {
    eyebrow: "Recognition",
    title: "Community & institutional recognition",
    blurb: "Local institutions that have spotlighted Florida Honey Bees and its founder.",
  },
};

export const MEDIA: MediaItem[] = [
  {
    slug: "seabreeze-sting-operation",
    kind: "editorial",
    outlet: "Seabreeze Communications",
    headline: "Sting Operation",
    date: "2025-09-22",
    dateLabel: "October 2025 issue",
    summary:
      "A feature interview with Iam Hedendal, founder of Florida Honey Bees in Delray Beach, on inspecting hives, harvesting honey and rescuing colonies that would otherwise be destroyed.",
    url: "https://burntstorelakes.seabreezecommunications.com/2025/09/22/sting-operation/",
    quote: "Every hive I rescue gets a second chance.",
  },
  {
    slug: "atlantic-ave-corey-heyman",
    kind: "editorial",
    outlet: "Atlantic Ave Magazine",
    headline: "Corey Heyman: Sunshine Spreader and Miracle Worker",
    date: "2025-01-04",
    dateLabel: "January 4, 2025",
    summary:
      "A profile of a Delray Beach community figure that names Iam Hedendal, owner of Florida Honey Bees, among the local small-business owners in the Coco Market community.",
    url: "https://www.atlanticavemagazine.com/corey-heyman-sunshine-spreader-and-miracle-worker/",
  },
  {
    slug: "4boca-garden-club",
    kind: "education",
    outlet: "4Boca",
    headline: "Boca Raton Garden Club Presents Expert “Beekeeper”",
    date: "2024-01-11",
    dateLabel: "January 11, 2024",
    summary:
      "4Boca announced that Delray Beach beekeeper Iam Hedendal would present “How to Save the Honey Bees” at the Boca Raton Garden Club on February 6, 2024.",
    url: "https://www.4boca.com/boca-raton-garden-club-presents-expert-beekeper/",
  },
  {
    slug: "dbhs-smart-gardening",
    kind: "education",
    outlet: "Delray Beach Historical Society",
    headline: "Smart Gardening: Meet Your Local Bee Keeper!",
    date: "2023-04-13",
    dateLabel: "April 13, 2023",
    summary:
      "A Smart Gardening event at the Delray Beach Historical Society: a talk on local honey bees with Iam Hedendal, followed by a raw honey tasting.",
    url: "https://delraybeachhistory.org/events/smart-gardening-meet-your-local-bee-keeper/",
  },
  {
    slug: "delray-cra-greenmarket-spotlight",
    kind: "community",
    outlet: "Delray Beach CRA",
    headline: "Spotlighting New Delray Winter GreenMarket Vendors",
    date: "2023-01-30",
    dateLabel: "January 30, 2023",
    summary:
      "The Delray Beach Community Redevelopment Agency introduced Florida Honey Bees as a new GreenMarket vendor: founded in 2020 by a lifelong Delray Beach resident, offering hive removal and seasonal local honey.",
    url: "https://delraycra.org/spotlighting-new-delray-winter-greenmarket-vendors/",
  },
  {
    slug: "delray-greenmarket-vendor",
    kind: "community",
    outlet: "Delray Beach GreenMarket",
    headline: "Official Winter GreenMarket vendor, 2026–2027 season",
    dateLabel: "2026–2027 season",
    summary:
      "Florida Honey Bees is listed among the official vendors of the Delray Beach Winter GreenMarket, selling local honey, pollen, propolis and beeswax.",
    url: "https://delraycra.org/green-market/",
  },
  {
    slug: "dbhs-shop-honey",
    kind: "community",
    outlet: "Delray Beach Historical Society",
    headline: "Florida Honey Bees Honey",
    dateLabel: "Museum shop listing",
    summary:
      "The Historical Society's shop stocks Florida Honey Bees honey, made locally by Iam Hedendal in Delray Beach.",
    url: "https://delraybeachhistory.org/shop/florida-honey-bees-honey/",
  },
];

/** Outlets for the home page "As Featured In" strip, each linking to its first entry. */
export const FEATURED_OUTLETS = Array.from(new Map(MEDIA.map((m) => [m.outlet, m])).values());
