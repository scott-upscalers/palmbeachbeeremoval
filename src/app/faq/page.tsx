import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { BUSINESS } from "@/content/business";
import { FAQS } from "@/content/faqs";
import { PATHS } from "@/lib/paths";
import { breadcrumbs, faqPage } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bee Removal FAQ",
  description: `Answers to common bee removal questions in Palm Beach County: live removal, cost, swarms, Africanized bees and 24/7 service from ${BUSINESS.name}.`,
  alternates: { canonical: PATHS.faq },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqPage(FAQS), breadcrumbs([{ name: "FAQ", path: PATHS.faq }])]} />
      <PageHero
        crumbs={[{ name: "FAQ" }]}
        title="Bee Removal FAQ"
        intro="Straight answers to the questions we hear most. Still not sure? Call us any time, day or night."
      />
      <section>
        <div className="wrap">
          <Faq items={FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
