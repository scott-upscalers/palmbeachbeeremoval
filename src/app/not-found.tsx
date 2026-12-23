import Link from "next/link";
import { BUSINESS, telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ padding: "90px 0" }}>
      <div className="wrap">
        <h1>This page flew away 🐝</h1>
        <p style={{ marginTop: 12 }}>The page you were looking for doesn&apos;t exist. Need bees removed? We&apos;re open 24/7.</p>
        <div className="hero-actions" style={{ marginTop: 22 }}>
          <a className="btn btn-honey" href={telHref}>
            📞 Call {BUSINESS.phone}
          </a>
          <Link className="btn btn-ghost on-dark" href={PATHS.home}>
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
