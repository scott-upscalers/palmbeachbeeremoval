import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Sidebar } from "@/components/Sidebar";
import { BUSINESS } from "@/content/business";
import { IMAGES } from "@/content/images";
import { PRICE_INTRO } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bee Removal Cost in Palm Beach County",
  description:
    "What decides the cost of bee removal in Palm Beach County: location of the colony, height, materials, comb and repair. Get a clear price before work starts.",
  alternates: { canonical: PATHS.cost },
};

/** No dollar figures: the client hasn't given prices yet. Relative effort only. */
const JOBS = [
  { job: "Swarm on a low branch, fence or mailbox", effort: "Low", why: "No comb, quick to collect" },
  { job: "Swarm high in a tree or on a roof line", effort: "Low to medium", why: "Ladders or a lift needed" },
  { job: "Colony in a meter box, irrigation box or shed", effort: "Medium", why: "Comb to remove, easy access" },
  { job: "Colony in a tree hollow or palm", effort: "Medium", why: "Comb inside the trunk, sometimes at height" },
  { job: "Colony inside a wall", effort: "Medium to high", why: "Wall opened, comb removed, patched" },
  { job: "Colony under roof tile or in a soffit", effort: "High", why: "Work at height, tiles lifted and re-set" },
  { job: "Large, long-established colony", effort: "High", why: "Lots of comb and honey, longer cleanup" },
];

const FACTORS = [
  { t: "Where the colony is", d: "Out in the open, inside a wall, under tile or in the ground each need different work and equipment." },
  { t: "Height and access", d: "Ground level is quickest. Second storys, steep roofs and high palms need ladders, a lift or extra hands." },
  { t: "Building material", d: "Drywall and soffit panels open easily. Stucco, concrete block and barrel tile take more time to open and close." },
  { t: "How long the bees have been there", d: "A new colony has a little comb. One that has been there a season or more can fill a wall bay." },
  { t: "Repair and finish", d: "Patching, stucco, paint and tile replacement are quoted separately so you can see exactly what you're paying for." },
  { t: "Timing", d: "Night, weekend and holiday emergency call-outs cost more than a booked visit." },
];

const COST_FAQS = [
  { q: "Can you give me a price over the phone?", a: "Often, a rough idea, especially with a photo. A firm price comes once we see where the colony is and what has to be opened." },
  { q: "Is spraying cheaper?", a: "Spraying may look cheaper on the day, but the comb stays inside, melts, attracts pests and draws new swarms. Fixing that later usually costs more than a proper removal." },
  { q: "Do you charge to come out?", a: "Ask us when you call. We'll tell you up front how the visit and the removal are priced." },
  { q: "Does homeowners insurance cover bee removal?", a: "Usually not the removal itself, but damage caused by a colony is sometimes covered. Check your policy or ask your insurer." },
];

export default function CostPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Bee Removal Cost", path: PATHS.cost }]), faqPage(COST_FAQS)]} />
      <PageHero
        crumbs={[{ name: "Bee Removal Cost" }]}
        title="Bee Removal Cost in Palm Beach County"
        intro="What decides the price of a bee removal, and why the cheapest option on the day is rarely the cheapest in the end."
      />
      <section>
        <div className="wrap split">
          <article className="prose">
            <p className="lede">{PRICE_INTRO}</p>

            <h2>Typical Jobs, From Simplest to Most Involved</h2>
            <div className="table-wrap">
              <table className="cmp">
                <thead>
                  <tr>
                    <th scope="col">Job</th>
                    <th scope="col">Relative effort</th>
                    <th scope="col">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {JOBS.map((j) => (
                    <tr key={j.job}>
                      <td>{j.job}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{j.effort}</td>
                      <td>{j.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>What Affects the Price</h2>
            {FACTORS.map((f) => (
              <div key={f.t}>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}

            <PhotoGrid photos={[IMAGES.highEave, IMAGES.combFromRoof]} />

            <h2>Why Live Removal Pays Off</h2>
            <p>
              A sprayed colony leaves its comb behind. In Florida heat that comb softens, honey leaks into walls and
              ceilings, pests move in and the smell draws the next swarm to the same spot. Taking the colony and comb out
              once, and sealing the entry, is what ends the problem. See{" "}
              <Link href={PATHS.service("honeycomb-removal-repair")}>honeycomb removal &amp; repair</Link>.
            </p>

            <h2>Get Your Price</h2>
            <p>
              Call {BUSINESS.phone} or send us a photo. You&apos;ll know the price before any work starts.
            </p>

            <h2>Cost FAQ</h2>
            <Faq items={COST_FAQS} />
          </article>
          <Sidebar />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
