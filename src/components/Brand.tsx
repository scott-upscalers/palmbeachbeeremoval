import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/content/business";

interface Props {
  tagline?: boolean;
  /** Load the logo straight away. Set for the header, which is always above the fold. */
  eager?: boolean;
  className?: string;
}

/** Header/footer brand: the badge logo + name. The link's label names it, so the logo's alt is empty. */
export function Brand({ tagline = true, eager = false, className = "" }: Props) {
  return (
    <Link href="/" className={`brand ${className}`} aria-label={`${BUSINESS.name}, home`}>
      <Image
        className="brand-logo"
        src={BUSINESS.logo}
        alt=""
        width={96}
        height={96}
        loading={eager ? "eager" : "lazy"}
      />
      <span>
        {BUSINESS.name}
        {tagline && <small>24/7 Live Removal · {BUSINESS.county}</small>}
      </span>
    </Link>
  );
}
