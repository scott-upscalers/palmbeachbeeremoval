import Link from "next/link";
import type { Service } from "@/content/services";
import { PATHS } from "@/lib/paths";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as const;
  return (
    <article className="card">
      <div className="ico" aria-hidden="true">
        {service.icon}
      </div>
      <H style={headingLevel === 2 ? { fontSize: "1.3rem" } : undefined}>
        <Link href={PATHS.service(service.slug)}>{service.name}</Link>
      </H>
      <p>{service.card}</p>
      <Link className="more" href={PATHS.service(service.slug)} aria-label={`Learn more about ${service.name}`}>
        Learn more →
      </Link>
    </article>
  );
}
