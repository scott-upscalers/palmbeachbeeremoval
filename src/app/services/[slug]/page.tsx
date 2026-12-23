import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaList } from "@/components/AreaList";
import { BusinessName } from "@/components/BusinessName";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Sidebar } from "@/components/Sidebar";
import { AREAS_AZ } from "@/content/areas";
import { BUSINESS, telHref } from "@/content/business";
import { getService, PRICE_INTRO, SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, faqPage, service as serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: { absolute: `${s.name} in Palm Beach County, FL | Open 24/7` },
    description: s.metaDescription,
    alternates: { canonical: PATHS.service(s.slug) },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = PATHS.service(s.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s.name, s.metaDescription, path),
          breadcrumbs([
            { name: "Services", path: PATHS.services },
            { name: s.name, path },
          ]),
          faqPage(s.faqs),
        ]}
      />
      <PageHero
        crumbs={[{ name: "Services", path: PATHS.services }, { name: s.name }]}
        title={`${s.name} in Palm Beach County`}
        intro={s.intro}
      />
      <section>
        <div className="wrap split">
          <article className="prose">
            <p className="lede">{s.lede}</p>

            <h2>What {s.name} Includes</h2>
            <ul>
              {s.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <PhotoGrid
              items={s.photos.map((photo, i) => ({ photo, caption: s.photoCaptions[i] }))}
            />

            <h2>How We Do It</h2>
            <ol className="steps-list">
              {s.steps.map((st) => (
                <li key={st.title}>
                  <strong>{st.title}.</strong> {st.text}
                </li>
              ))}
            </ol>

            <h2>What Affects the Price</h2>
            <p>{PRICE_INTRO}</p>
            <ul>
              {s.priceFactors.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p>
              <Link href={PATHS.cost}>See our full guide to bee removal cost</Link>.
            </p>

            <h2>After the Bees Are Gone</h2>
            <p>{s.after}</p>

            <div className="card callout">
              <h3>🚨 Bees stinging or inside the house?</h3>
              <p>
                Keep people and pets away, don&apos;t spray, and call <BusinessName />. Our line is answered 24 hours a
                day, 7 days a week, 365 days a year.
              </p>
              <a className="btn btn-call" href={telHref}>
                📞 Call {BUSINESS.phone}
              </a>
            </div>

            <h2>{s.name} Across Palm Beach County</h2>
            <p>
              We provide {s.name.toLowerCase()} in every city, town and village in {BUSINESS.county}. Choose your area
              for local details:
            </p>
            <AreaList areas={AREAS_AZ} />

            <h2>{s.name} FAQ</h2>
            <Faq items={s.faqs} />
          </article>
          <Sidebar exclude={s.slug} heading={`Request ${s.name}`} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
