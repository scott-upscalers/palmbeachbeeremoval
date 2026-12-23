import Link from "next/link";
import { LeadCard } from "./LeadCard";
import { SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";

/** Template inner-page sidebar: sticky quote card + other services. */
export function Sidebar({ exclude, heading }: { exclude?: string; heading?: string }) {
  return (
    <aside className="sidebar">
      <LeadCard heading={heading} />
      <div className="card" style={{ marginTop: 22 }}>
        <h3 style={{ marginBottom: 14 }}>Other Services</h3>
        <ul className="checks" style={{ gap: 10 }}>
          {SERVICES.filter((s) => s.slug !== exclude).map((s) => (
            <li key={s.slug}>
              <Link href={PATHS.service(s.slug)}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
