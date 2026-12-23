import Link from "next/link";
import { telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";

export function MobileBar() {
  return (
    <div className="mobilebar">
      <a className="c" href={telHref}>
        📞 Call 24/7
      </a>
      <Link className="q" href={PATHS.quote}>
        Get a Quote
      </Link>
    </div>
  );
}
