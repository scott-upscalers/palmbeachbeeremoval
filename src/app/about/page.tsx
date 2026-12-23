import type { Metadata } from "next";
import Link from "next/link";
import { BusinessName } from "@/components/BusinessName";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Sidebar } from "@/components/Sidebar";
import { BUSINESS } from "@/content/business";
import { IMAGES } from "@/content/images";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, person } from "@/lib/schema";

export const metadata: Metadata = {
  title: `About ${BUSINESS.owner}, Beekeeper & Founder`,
  description: `${BUSINESS.name} is led by Delray Beach beekeeper ${BUSINESS.owner}, founder of ${BUSINESS.parentBrand} (est. ${BUSINESS.parentFounded}). Live bee removal across Palm Beach County.`,
  alternates: { canonical: PATHS.about },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[person(), breadcrumbs([{ name: "About", path: PATHS.about }])]} />
      <PageHero
        crumbs={[{ name: "About" }]}
        title={`Meet ${BUSINESS.owner}`}
        intro={`Beekeeper, educator and founder of ${BUSINESS.parentBrand}. Now bringing live honey bee removal to every corner of ${BUSINESS.county}.`}
      />
      <section>
        <div className="wrap split">
          <article className="prose">
            <h2 style={{ marginTop: 0 }} id="iam-hedendal">
              From Delray Beach Beekeeper to County-Wide Bee Rescue
            </h2>
            <p className="lede">
              {BUSINESS.owner} is a lifelong Delray Beach resident who founded {BUSINESS.parentBrand} in{" "}
              {BUSINESS.parentFounded}. What started as keeping and rescuing honey bees grew into hive removals, local
              honey and a familiar stall at the Delray Beach GreenMarket.
            </p>
            <p>
              <BusinessName /> is the next step: the same hands-on, live-removal approach, now offered around the clock
              to homes, businesses and communities in all 39 cities and towns of {BUSINESS.county}.
            </p>

            <h2>What We Believe</h2>
            <ul className="checks" style={{ margin: "0 0 18px" }}>
              <li>Honey bees are pollinators worth saving, so colonies are removed alive and relocated</li>
              <li>A removal isn&apos;t finished until the comb is out and the entry is sealed</li>
              <li>People with bees in their home need an answer now, so the phone is answered 24/7/365</li>
              <li>Every customer should know the price before work starts</li>
            </ul>

            <h2>Teaching the Community About Bees</h2>
            <p>
              {BUSINESS.owner} regularly teaches residents about bees: a talk with a raw honey tasting at the Delray
              Beach Historical Society&apos;s Smart Gardening series in April 2023, and &ldquo;How to Save the
              Honey Bees&rdquo; at the Boca Raton Garden Club in February 2024.
            </p>
            <p>
              In January 2023, the Delray Beach CRA introduced {BUSINESS.parentBrand} as a new GreenMarket vendor,
              noting that the business then managed over 100 hives and had completed more than 400 removals.
            </p>
            <p>
              <Link href={PATHS.media}>See all media coverage and appearances</Link>.
            </p>

            <PhotoGrid
              items={[
                { photo: IMAGES.beekeeperTending, caption: "Relocated colonies are kept in managed hives." },
                { photo: IMAGES.combPiece, caption: `${BUSINESS.parentBrand} is also known for local honey.` },
              ]}
            />

            <h2>Based in Boynton Beach, Serving the Whole County</h2>
            <p>
              We work from {BUSINESS.address.street} in {BUSINESS.address.city} and cover every municipality in{" "}
              {BUSINESS.county}, from Boca Raton and Delray Beach to Jupiter, Tequesta, Wellington and the Glades.{" "}
              <Link href={PATHS.areas}>See all service areas</Link>.
            </p>
          </article>
          <Sidebar />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
