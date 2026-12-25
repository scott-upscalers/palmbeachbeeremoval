import Image from "next/image";
import type { Photo } from "@/content/images";

/** Captioned photos: two columns for 2 or 4 photos, otherwise three. */
export function PhotoGrid({ photos }: { photos: readonly Photo[] }) {
  const twoColumns = photos.length === 2 || photos.length === 4;
  return (
    <div className={`photo-grid ${twoColumns ? "n2" : ""}`}>
      {photos.map((p) => (
        <figure key={p.src} className="photo">
          <div className="frame">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={twoColumns ? "(max-width: 560px) 100vw, 400px" : "(max-width: 560px) 100vw, (max-width: 980px) 50vw, 380px"}
              className="object-cover"
            />
          </div>
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
