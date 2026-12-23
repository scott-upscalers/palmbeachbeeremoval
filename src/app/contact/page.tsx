import type { Metadata } from "next";
import { BusinessName } from "@/components/BusinessName";
import { JsonLd } from "@/components/JsonLd";
import { LeadCard } from "@/components/LeadCard";
import { PageHero } from "@/components/PageHero";
import { BUSINESS, fullAddress, smsHref, telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us: Call 24/7",
  description: `Contact ${BUSINESS.name}: call or text ${BUSINESS.phone}, answered 24/7/365. ${fullAddress}.`,
  alternates: { canonical: PATHS.contact },
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: PATHS.contact }])} />
      <PageHero
        crumbs={[{ name: "Contact" }]}
        title="Contact Us"
        intro="The fastest way to reach us is a call. Our line is answered 24 hours a day, 7 days a week, 365 days a year."
      />
      <section>
        <div className="wrap split">
          <div>
            <div className="card-grid g2">
              <div className="card">
                <div className="ico" aria-hidden="true">
                  📞
                </div>
                <h2 style={{ fontSize: "1.3rem", marginBottom: 6 }}>Call or text</h2>
                <p>
                  <a href={telHref} style={{ fontWeight: 800, fontSize: "1.2rem" }}>
                    {BUSINESS.phone}
                  </a>
                </p>
                <p>
                  <a className="more" href={smsHref}>
                    Send a text with a photo →
                  </a>
                </p>
              </div>
              <div className="card">
                <div className="ico" aria-hidden="true">
                  🕐
                </div>
                <h2 style={{ fontSize: "1.3rem", marginBottom: 6 }}>Hours</h2>
                <p>
                  <strong>{BUSINESS.hoursLabel}.</strong> Nights, weekends and holidays included.
                </p>
              </div>
              <div className="card">
                <div className="ico" aria-hidden="true">
                  📍
                </div>
                <h2 style={{ fontSize: "1.3rem", marginBottom: 6 }}>Address</h2>
                <p>
                  <BusinessName />
                  <br />
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
                </p>
              </div>
              <div className="card">
                <div className="ico" aria-hidden="true">
                  🗺️
                </div>
                <h2 style={{ fontSize: "1.3rem", marginBottom: 6 }}>Service area</h2>
                <p>All 39 cities, towns and villages of {BUSINESS.county}.</p>
              </div>
            </div>
            <div
              className="photo"
              style={{ marginTop: 26, aspectRatio: "16 / 10", display: "block", background: "var(--color-line)" }}
            >
              <iframe
                title={`Map: ${fullAddress}`}
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <aside className="sidebar">
            <LeadCard />
          </aside>
        </div>
      </section>
    </>
  );
}
