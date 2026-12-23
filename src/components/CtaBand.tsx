import Link from "next/link";
import { BUSINESS, telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";

export function CtaBand({
  title = "Bees where they shouldn't be? Call now.",
  text = `We answer 24 hours a day, 7 days a week, 365 days a year, everywhere in ${BUSINESS.county}.`,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-cream">
      <div className="wrap">
        <div className="ctaband">
          <h2>{title}</h2>
          <p className="sub center" style={{ color: "#3a2a00" }}>
            {text}
          </p>
          <div className="actions">
            <a className="btn btn-call btn-lg" href={telHref}>
              📞 Call {BUSINESS.phone}
            </a>
            <Link className="btn btn-ghost btn-lg" href={PATHS.quote}>
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
