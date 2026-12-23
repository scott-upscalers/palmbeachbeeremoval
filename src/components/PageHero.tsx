import Link from "next/link";
import { LinkedText } from "./LinkedText";
import { BUSINESS, telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";

export interface Crumb {
  name: string;
  path?: string;
}

export function PageHero({ crumbs, title, intro }: { crumbs: Crumb[]; title: string; intro: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.name}>
              {" › "}
              {c.path ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        <p style={{ marginTop: 12 }}>
          <LinkedText text={intro} linkClassName="text-white underline underline-offset-4" />
        </p>
        <div className="hero-actions" style={{ marginTop: 22 }}>
          <a className="btn btn-honey" href={telHref}>
            📞 Call {BUSINESS.phone}
          </a>
          <Link className="btn btn-ghost on-dark" href={PATHS.quote}>
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
