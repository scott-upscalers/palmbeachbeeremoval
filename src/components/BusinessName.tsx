import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { PATHS } from "@/lib/paths";

/**
 * The business name as text. Links to the Google Business Profile once BUSINESS.gmbUrl is set;
 * until then it links to the Contact page.
 */
export function BusinessName({ className }: { className?: string }) {
  if (BUSINESS.gmbUrl) {
    return (
      <a href={BUSINESS.gmbUrl} target="_blank" rel="noopener noreferrer" className={className}>
        {BUSINESS.name}
      </a>
    );
  }
  return (
    <Link href={PATHS.contact} className={className}>
      {BUSINESS.name}
    </Link>
  );
}
