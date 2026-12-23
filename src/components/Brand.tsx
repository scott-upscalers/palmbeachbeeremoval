import Link from "next/link";
import { BUSINESS } from "@/content/business";

/** Header/footer brand: honey circle with a bee + name (the client has no logo yet). */
export function Brand({ tagline = true, className = "" }: { tagline?: boolean; className?: string }) {
  return (
    <Link href="/" className={`brand ${className}`} aria-label={`${BUSINESS.name}, home`}>
      <span className="bee" aria-hidden="true">
        🐝
      </span>
      <span>
        {BUSINESS.name}
        {tagline && <small>24/7 Live Removal · {BUSINESS.county}</small>}
      </span>
    </Link>
  );
}
