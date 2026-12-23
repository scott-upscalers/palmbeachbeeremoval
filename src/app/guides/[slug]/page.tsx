import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Sidebar } from "@/components/Sidebar";
import { getGuide, GUIDES } from "@/content/guides";
import { getService, type Service } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { abs, breadcrumbs } from "@/lib/schema";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { title: { absolute: g.title }, description: g.metaDescription, alternates: { canonical: PATHS.guide(g.slug) } };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const related = g.related.map(getService).filter((s): s is Service => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.metaDescription,
            url: abs(PATHS.guide(g.slug)),
            author: { "@id": abs("/#business") },
            publisher: { "@id": abs("/#business") },
          },
          breadcrumbs([
            { name: "Guides", path: PATHS.guides },
            { name: g.title, path: PATHS.guide(g.slug) },
          ]),
        ]}
      />
      <PageHero crumbs={[{ name: "Guides", path: PATHS.guides }, { name: g.title }]} title={g.title} intro={g.intro} />
      <section>
        <div className="wrap split">
          <article className="prose">
            <figure className="photo" style={{ marginBottom: 10 }}>
              <div className="frame" style={{ aspectRatio: "16 / 9" }}>
                <Image src={g.image.src} alt={g.image.alt} fill sizes="(max-width: 980px) 100vw, 700px" className="object-cover" />
              </div>
            </figure>
            {g.sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <h2>Related Services</h2>
            <ul className="checks" style={{ margin: 0 }}>
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={PATHS.service(s.slug)}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </article>
          <Sidebar />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
