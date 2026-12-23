import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { BUSINESS } from "@/content/business";
import { SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bee Removal Services in Palm Beach County",
  description: `All ${SERVICES.length} bee removal services from ${BUSINESS.name}: live removal, swarms, hives, walls, roofs, trees, honeycomb repair and bee proofing. Open 24/7.`,
  alternates: { canonical: PATHS.services },
};

const COMPARE = [
  { problem: "A ball of bees on a branch, fence or car", service: "bee-swarm-removal", work: "Collect the swarm alive", time: "Usually under an hour" },
  { problem: "Bees going in and out of a wall gap", service: "bees-in-walls", work: "Open, remove colony and comb, seal", time: "A few hours to most of a day" },
  { problem: "Bees at the roof line, tiles or soffit", service: "bees-in-roofs-soffits", work: "Lift tiles or panels, remove, re-set, seal", time: "A few hours to most of a day" },
  { problem: "Bees in a hollow trunk or palm", service: "bees-in-trees", work: "Remove colony and comb, keep the tree", time: "One to a few hours" },
  { problem: "Honey leaking, old comb after spraying", service: "honeycomb-removal-repair", work: "Remove comb, clean, repair", time: "Depends on the repair" },
  { problem: "Stinging, bees indoors, allergy risk", service: "emergency-bee-removal", work: "Make safe now, then full removal", time: "Answered 24/7" },
];

export default function ServicesPage() {
  const byslug = new Map(SERVICES.map((s) => [s.slug, s]));
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: PATHS.services }])} />
      <PageHero
        crumbs={[{ name: "Services" }]}
        title="Bee Removal Services"
        intro={`Every service we offer across ${BUSINESS.county}. Each one is a live removal: the bees are relocated, the comb comes out and the entry is sealed.`}
      />
      <section>
        <div className="wrap">
          <div className="card-grid g3">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} headingLevel={2} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cream">
        <div className="wrap">
          <span className="eyebrow">Which service do I need?</span>
          <h2 style={{ marginBottom: 10 }}>Match What You See to the Right Service</h2>
          <p className="sub">Not sure? Send us a photo and we&apos;ll tell you.</p>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col">What you see</th>
                  <th scope="col">Service</th>
                  <th scope="col">What we do</th>
                  <th scope="col">Typical time on site</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.problem}>
                    <td>{r.problem}</td>
                    <td>
                      <Link href={PATHS.service(r.service)}>{byslug.get(r.service)?.name}</Link>
                    </td>
                    <td>{r.work}</td>
                    <td>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
