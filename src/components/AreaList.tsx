import Link from "next/link";
import type { Area } from "@/content/areas";
import { PATHS } from "@/lib/paths";

export function AreaList({ areas }: { areas: Area[] }) {
  return (
    <div className="area-list">
      {areas.map((a) => (
        <Link key={a.slug} href={PATHS.area(a.slug)}>
          {a.name}
        </Link>
      ))}
    </div>
  );
}
