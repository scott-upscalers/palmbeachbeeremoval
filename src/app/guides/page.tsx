import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { GUIDES } from "@/content/guides";
import { PATHS } from "@/lib/paths";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bee Guides for Palm Beach County Homeowners",
  description:
    "Plain-English bee guides: what to do when you find bees, how to tell a swarm from a hive, and Africanized honey bees in South Florida.",
  alternates: { canonical: PATHS.guides },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Guides", path: PATHS.guides }])} />
      <PageHero
        crumbs={[{ name: "Guides" }]}
        title="Bee Guides"
        intro="Short, practical guides for Palm Beach County homes and businesses: what to do, what not to do, and when to call."
      />
      <section>
        <div className="wrap">
          <div className="card-grid g3">
            {GUIDES.map((g) => (
              <article key={g.slug} className="card">
                <div className="ico" aria-hidden="true">
                  {g.icon}
                </div>
                <h2 style={{ fontSize: "1.3rem", marginBottom: 8 }}>
                  <Link href={PATHS.guide(g.slug)} style={{ color: "inherit" }}>
                    {g.title}
                  </Link>
                </h2>
                <p>{g.card}</p>
                <Link className="more" href={PATHS.guide(g.slug)} aria-label={`Read: ${g.title}`}>
                  Read the guide →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
