import type { Metadata } from "next";
import Link from "next/link";
import { AreaList } from "@/components/AreaList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { AREAS, AREAS_AZ, FEATURED_AREAS } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { PATHS } from "@/lib/paths";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Areas: All of Palm Beach County",
  description: `Live bee removal in all ${AREAS.length} cities, towns and villages of Palm Beach County, FL, from Boca Raton to Tequesta and the Glades. Answered 24/7.`,
  alternates: { canonical: PATHS.areas },
};

export default function AreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Service Areas", path: PATHS.areas }])} />
      <PageHero
        crumbs={[{ name: "Service Areas" }]}
        title="Bee Removal Across Palm Beach County"
        intro={`Based in Boynton Beach, we cover every one of the ${AREAS.length} cities, towns and villages in ${BUSINESS.county}, from the coast to Lake Okeechobee. Our line is answered 24/7.`}
      />
      <section>
        <div className="wrap">
          <span className="eyebrow">Main cities</span>
          <h2 style={{ marginBottom: 22 }}>Our Most-Requested Cities</h2>
          <AreaList areas={FEATURED_AREAS} />
        </div>
      </section>
      <section className="bg-cream">
        <div className="wrap">
          <span className="eyebrow">Every municipality</span>
          <h2 style={{ marginBottom: 10 }}>All {AREAS.length} Palm Beach County Areas</h2>
          <p className="sub">Choose your city, town or village for local details.</p>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">About the area</th>
                </tr>
              </thead>
              <tbody>
                {AREAS_AZ.map((a) => (
                  <tr key={a.slug}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <Link href={PATHS.area(a.slug)}>
                        <strong>{a.name}</strong>
                      </Link>
                    </td>
                    <td>{a.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">
            Unincorporated {BUSINESS.county} too: if you&apos;re outside a city limit, we still serve you.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
