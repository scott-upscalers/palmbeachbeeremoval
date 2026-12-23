import Image from "next/image";
import Link from "next/link";
import { AreaList } from "@/components/AreaList";
import { BusinessName } from "@/components/BusinessName";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { LeadCard } from "@/components/LeadCard";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { AREAS, AREAS_AZ, FEATURED_AREAS } from "@/content/areas";
import { BUSINESS, telHref } from "@/content/business";
import { FAQS } from "@/content/faqs";
import { IMAGES } from "@/content/images";
import { FEATURED_OUTLETS } from "@/content/media";
import { HOME_SERVICES, SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { faqPage } from "@/lib/schema";

const HOME_FAQS = FAQS.slice(0, 6);

/** Template shows 24 area links: the client's 10 cities, then the rest A–Z. */
const HOME_AREAS = [...FEATURED_AREAS, ...AREAS_AZ.filter((a) => !a.featured)].slice(0, 24);

const STEPS = [
  { title: "Call or send a photo", text: "Tell us where the bees are. A photo helps us plan, and the line is answered 24/7." },
  { title: "Inspect and quote", text: "We confirm they're honey bees, find the colony and give you a clear price first." },
  { title: "Live removal", text: "Bees, brood and every piece of comb come out alive and go to a managed hive." },
  { title: "Clean and seal", text: "The cavity is cleaned and the entry sealed so a new swarm isn't drawn back." },
];

const STATS = [
  { n: "24/7", l: "Answered day and night" },
  { n: "365", l: "Days a year, holidays too" },
  { n: String(AREAS.length), l: "Palm Beach County cities & towns" },
  { n: String(BUSINESS.parentFounded), l: `${BUSINESS.parentBrand} founded` },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqPage(HOME_FAQS)} />

      {/* Hero */}
      <section className="hero">
        <Image src={IMAGES.heroBg.src} alt="" fill priority sizes="100vw" className="hero-bg" />
        <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="eyebrow" style={{ color: "var(--color-honey)" }}>
              Live Bee Removal · {BUSINESS.county}
            </span>
            <h1>24/7 Bee Removal Across Palm Beach County</h1>
            <p className="hero-sub">Live removal. No spraying. Every piece of comb out.</p>
            <p className="lead">
              <BusinessName className="text-white underline underline-offset-4" /> removes honey bee colonies alive from
              walls, roofs, trees and yards in all {AREAS.length} cities and towns of the county, then relocates them to
              managed hives. Led by Delray Beach beekeeper {BUSINESS.owner}.
            </p>
            <div className="badges">
              <span className="chip">24/7 Emergency Line</span>
              <span className="chip">Humane Live Removal</span>
              <span className="chip">Comb Removed &amp; Sealed</span>
              <span className="chip">All 39 Cities &amp; Towns</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-call btn-lg" href={telHref}>
                Call {BUSINESS.phone} Now
              </a>
              <a className="btn btn-honey btn-lg" href="#quote">
                Request a Quote
              </a>
            </div>
            <div className="trust-row">
              <span>✓ Bees relocated, not killed</span>
              <span>✓ Based in Boynton Beach</span>
              <span>✓ Since {BUSINESS.parentFounded}</span>
            </div>
          </div>
          <LeadCard />
        </div>
        </div>
      </section>

      {/* As Featured In (client request) */}
      <section style={{ padding: "34px 0", borderBottom: "1px solid var(--color-line)" }} aria-labelledby="featured-h">
        <div className="wrap" style={{ textAlign: "center" }}>
          <h2 id="featured-h" className="eyebrow" style={{ fontSize: "0.82rem", marginBottom: 16 }}>
            {BUSINESS.owner} as featured in
          </h2>
          <div className="press-strip">
            {FEATURED_OUTLETS.map((m) => (
              <Link key={m.outlet} href={`${PATHS.media}#${m.slug}`}>
                {m.outlet}
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 16, marginBottom: 0 }}>
            <Link className="more" href={PATHS.media}>
              See all media coverage →
            </Link>
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services">
        <div className="wrap">
          <div className="center" style={{ marginBottom: 40, textAlign: "center" }}>
            <span className="eyebrow">What we do</span>
            <h2>Bee Removal Services</h2>
            <p className="sub center">
              From a swarm on a branch to a colony built into a roof, every job is a live removal with the comb taken
              out and the entry sealed.
            </p>
          </div>
          <div className="card-grid g3">
            {HOME_SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 34 }}>
            <Link className="btn btn-ghost" href={PATHS.services}>
              See all {SERVICES.length} services →
            </Link>
          </p>
        </div>
      </section>

      {/* What we deal with (stock photos until client job photos arrive) */}
      <section className="bg-cream">
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 10 }}>
            <span className="eyebrow">Honey bees up close</span>
            <h2>What We Deal With Every Day</h2>
            <p className="sub center">
              Swarms, established colonies and the comb they leave behind. Each needs a different approach.
            </p>
          </div>
          <PhotoGrid
            items={[
              { photo: IMAGES.swarmBranch, caption: "A swarm resting on a branch while scouts look for a home." },
              { photo: IMAGES.beesOnComb, caption: "An established colony: brood, honey and pollen in the comb." },
              { photo: IMAGES.beekeeperFrame, caption: "Brood comb is kept with the colony when it is relocated." },
            ]}
          />
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <span className="eyebrow">How it works</span>
            <h2>From First Call to Sealed Entry</h2>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div key={s.title} className="step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 34 }}>
            <Link className="more" href={PATHS.cost}>
              What affects the cost of bee removal? →
            </Link>
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-dark" style={{ padding: "54px 0" }}>
        <div className="wrap stats">
          {STATS.map((s) => (
            <div key={s.l} className="stat">
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section>
        <div className="wrap split" style={{ gridTemplateColumns: "1.2fr 1fr" }}>
          <div>
            <span className="eyebrow">Why call us</span>
            <h2 style={{ marginBottom: 18 }}>A Beekeeper, Not an Exterminator</h2>
            <p className="sub" style={{ marginBottom: 22 }}>
              <BusinessName /> is led by {BUSINESS.owner}, who has kept and rescued honey bees in Palm Beach County since
              founding {BUSINESS.parentBrand} in {BUSINESS.parentFounded}.
            </p>
            <ul className="checks">
              <li>Every colony removed alive and relocated to a managed hive</li>
              <li>All comb and honey taken out, so nothing is left to melt or attract new swarms</li>
              <li>Entry points sealed after every removal</li>
              <li>Phone answered 24 hours a day, 365 days a year</li>
              <li>Every city and town in Palm Beach County, from Boca Raton to Tequesta to the Glades</li>
            </ul>
            <div className="hero-actions" style={{ marginTop: 28 }}>
              <a className="btn btn-call" href={telHref}>
                📞 Call {BUSINESS.phone}
              </a>
              <Link className="btn btn-ghost" href={PATHS.about}>
                About {BUSINESS.owner}
              </Link>
            </div>
          </div>
          <div className="card card-top-leaf">
            <div className="ico" aria-hidden="true">
              ⚠️
            </div>
            <h3>Africanized Bees Live in South Florida</h3>
            <p>
              Africanized honey bees look exactly like gentle European bees but defend their nest far more strongly. You
              can&apos;t tell them apart by looking, so treat every unknown colony with care: keep people and pets away,
              don&apos;t spray it, and don&apos;t run a mower or blower near it.
            </p>
            <Link className="more" href={PATHS.guide("africanized-bees-south-florida")}>
              Read our Africanized bee guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-cream">
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <span className="eyebrow">Service areas</span>
            <h2>Serving All of Palm Beach County</h2>
            <p className="sub center">
              Based in Boynton Beach and covering every one of the county&apos;s {AREAS.length} cities, towns and
              villages.
            </p>
          </div>
          <AreaList areas={HOME_AREAS} />
          <p style={{ textAlign: "center", marginTop: 30 }}>
            <Link className="btn btn-ghost" href={PATHS.areas}>
              View all {AREAS.length} areas →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <span className="eyebrow">Questions</span>
            <h2>Bee Removal FAQ</h2>
          </div>
          <Faq items={HOME_FAQS} />
          <p style={{ textAlign: "center", marginTop: 26 }}>
            <Link className="more" href={PATHS.faq}>
              See all FAQs →
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
