import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BusinessName } from "@/components/BusinessName";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/content/business";
import { IMAGES } from "@/content/images";
import { MEDIA, MEDIA_KINDS, type MediaKind } from "@/content/media";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, person } from "@/lib/schema";

export const metadata: Metadata = {
  title: `In the Media – ${BUSINESS.owner}`,
  description: `Press coverage, talks and community recognition for ${BUSINESS.owner}, founder of ${BUSINESS.parentBrand} and ${BUSINESS.name}.`,
  alternates: { canonical: PATHS.media },
};

const ORDER: MediaKind[] = ["editorial", "education", "community"];
const featureQuote = MEDIA.find((m) => m.quote);

export default function MediaPage() {
  return (
    <>
      <JsonLd data={[person(), breadcrumbs([{ name: "In the Media", path: PATHS.media }])]} />
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> › <span aria-current="page">In the Media</span>
          </nav>
          <span className="eyebrow" style={{ color: "var(--color-honey)" }}>
            Recognized Local Expertise in Honeybee Conservation
          </span>
          <h1>Palm Beach Bee Removal in the Media</h1>
          <p style={{ marginTop: 12 }}>
            Before founding <BusinessName className="text-white underline underline-offset-4" />, {BUSINESS.owner} built {BUSINESS.parentBrand} in Delray Beach, rescuing
            colonies, teaching residents about honey bees and selling local honey. Here is where that work has been
            covered.
          </p>
        </div>
      </section>

      {featureQuote && (
        <section style={{ paddingBottom: 0 }}>
          <div className="wrap" style={{ maxWidth: 860 }}>
            <blockquote className="quote" style={{ fontSize: "1.45rem", textAlign: "center", borderLeft: 0, borderTop: "5px solid var(--color-honey)" }}>
              &ldquo;{featureQuote.quote}&rdquo;
              <footer className="small" style={{ marginTop: 10, fontWeight: 600 }}>
                {BUSINESS.owner}, in{" "}
                <a href={featureQuote.url} target="_blank" rel="noopener noreferrer">
                  {featureQuote.outlet}, &ldquo;{featureQuote.headline}&rdquo;
                </a>
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      {ORDER.map((kind, i) => {
        const items = MEDIA.filter((m) => m.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} className={i % 2 === 1 ? "bg-cream" : undefined}>
            <div className="wrap">
              <span className="eyebrow">{MEDIA_KINDS[kind].eyebrow}</span>
              <h2 style={{ marginBottom: 8 }}>{MEDIA_KINDS[kind].title}</h2>
              <p className="sub" style={{ marginBottom: 28 }}>
                {MEDIA_KINDS[kind].blurb}
              </p>
              <div className="card-grid g2">
                {items.map((m) => (
                  <article key={m.slug} id={m.slug} className="card" style={{ scrollMarginTop: 110 }}>
                    <span className="tag">{m.outlet}</span>
                    <h3 style={{ margin: "14px 0 6px" }}>{m.headline}</h3>
                    <p className="small" style={{ marginBottom: 10 }}>
                      {m.date ? <time dateTime={m.date}>{m.dateLabel}</time> : m.dateLabel}
                    </p>
                    <p>{m.summary}</p>
                    <a className="more" href={m.url} target="_blank" rel="noopener noreferrer">
                      Read at {m.outlet} ↗
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section>
        <div className="wrap" style={{ maxWidth: 860, textAlign: "center" }}>
          <h2 style={{ marginBottom: 12 }}>One Beekeeper, Two Names</h2>
          <p className="sub center">
            {BUSINESS.parentBrand} is {BUSINESS.owner}&apos;s beekeeping and honey business, founded in{" "}
            {BUSINESS.parentFounded}. <BusinessName /> is the bee removal service, built on the same live-removal
            approach and now available 24/7 across {BUSINESS.county}.
          </p>
          <figure className="photo" style={{ maxWidth: 560, margin: "26px auto 0" }}>
            <div className="frame">
              <Image
                src={IMAGES.marketStall.src}
                alt={IMAGES.marketStall.alt}
                fill
                sizes="(max-width: 600px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <figcaption>{IMAGES.marketStall.caption}</figcaption>
          </figure>
          <p style={{ marginTop: 18 }}>
            <Link className="btn btn-ghost" href={PATHS.about}>
              About {BUSINESS.owner}
            </Link>{" "}
            <Link className="btn btn-ghost" href={PATHS.service("live-bee-removal")} style={{ marginTop: 8 }}>
              Live Bee Removal
            </Link>
          </p>
          <p className="small" style={{ marginTop: 18 }}>
            Media inquiries: call {BUSINESS.phone}.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
