import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaList } from "@/components/AreaList";
import { BusinessName } from "@/components/BusinessName";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { LinkedText } from "@/components/LinkedText";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { Sidebar } from "@/components/Sidebar";
import { AREAS, getArea } from "@/content/areas";
import { BUSINESS, telHref } from "@/content/business";
import { GUIDES } from "@/content/guides";
import { getService, PRICE_INTRO, type Service } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, faqPage, service as serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: `Bee Removal in ${a.name}, FL | ${BUSINESS.name}` },
    description: `Live bee removal in ${a.name}, FL: swarms, hives in walls, roofs and trees, honeycomb removal and sealing. Answered 24/7. Call ${BUSINESS.phone}.`,
    alternates: { canonical: PATHS.area(a.slug) },
  };
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[slug]">) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const path = PATHS.area(a.slug);
  const services = a.services.map(getService).filter((s): s is Service => Boolean(s));
  // One photo from each of this area's two lead services, rotated so neighboring areas differ.
  const turn = AREAS.indexOf(a);
  const photos = services.slice(0, 2).map((s) => s.photos[turn % s.photos.length]);
  const nearby = a.nearby.map(getArea).filter((n) => n !== undefined);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(`Bee Removal in ${a.name}, FL`, a.intro, path, a.name),
          breadcrumbs([
            { name: "Service Areas", path: PATHS.areas },
            { name: a.name, path },
          ]),
          faqPage(a.faqs),
        ]}
      />
      <PageHero
        crumbs={[{ name: "Service Areas", path: PATHS.areas }, { name: `${a.name}, FL` }]}
        title={`Bee Removal in ${a.name}, FL`}
        intro={a.intro}
      />
      <section>
        <div className="wrap split">
          <article className="prose">
            <h2 style={{ marginTop: 0 }}>Where We Find Bees in {a.name}</h2>
            <p className="lede">
              <LinkedText text={a.findBees} />
            </p>

            <h2>Bee Removal Services in {a.name}</h2>
            <div className="card-grid g2" style={{ marginTop: 18 }}>
              {services.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
            <p style={{ marginTop: 18 }}>
              <Link href={PATHS.services}>See all our bee removal services</Link>.
            </p>
            <PhotoGrid photos={photos} />
            <p className="small">Photos from our own removal jobs.</p>

            <h2>Why {a.name} Calls Us</h2>
            <p>
              <LinkedText text={a.local} />
            </p>
            <ul className="checks" style={{ margin: "0 0 18px" }}>
              <li>Colonies removed alive and relocated, never sprayed</li>
              <li>All comb and honey taken out, entry sealed</li>
              <li>Led by beekeeper {BUSINESS.owner}, founder of {BUSINESS.parentBrand}</li>
              <li>Phone answered 24/7/365</li>
            </ul>

            <div className="card callout">
              <h3>🚨 Emergency bee removal in {a.name}</h3>
              <p>
                Bees stinging, inside the house or swarming a doorway? Move people and pets indoors, don&apos;t spray,
                and call <BusinessName />. We answer day and night, weekends and holidays included.
              </p>
              <a className="btn btn-call" href={telHref}>
                📞 Call {BUSINESS.phone}
              </a>
            </div>

            <h2>Bee Removal Cost in {a.name}</h2>
            <p>{PRICE_INTRO}</p>
            <p>
              <Link href={PATHS.cost}>What affects the cost of bee removal</Link>.
            </p>

            <h2>Nearby Areas We Serve</h2>
            <AreaList areas={nearby} />
            <p style={{ marginTop: 14 }}>
              <Link href={PATHS.areas}>All {AREAS.length} Palm Beach County areas</Link>.
            </p>

            <h2>Bee Removal in {a.name}: FAQ</h2>
            <Faq items={a.faqs} />

            <div className="card" style={{ marginTop: 30 }}>
              <h3>Helpful bee guides</h3>
              <ul className="checks" style={{ gap: 10, margin: "12px 0 0" }}>
                {GUIDES.map((g) => (
                  <li key={g.slug}>
                    <Link href={PATHS.guide(g.slug)}>{g.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <Sidebar heading={`Bee Removal in ${a.name}`} />
        </div>
      </section>
      <CtaBand title={`Bees in ${a.name}? Call now.`} />
    </>
  );
}
