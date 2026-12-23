import Image from "next/image";
import type { Photo } from "@/content/images";

export interface Captioned {
  photo: Photo;
  caption: string;
}

export function PhotoGrid({ items }: { items: Captioned[] }) {
  const cols = items.length === 2 ? "n2" : "";
  return (
    <div className={`photo-grid ${cols}`}>
      {items.map(({ photo, caption }) => (
        <figure key={photo.src} className="photo">
          <div className="frame">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={items.length === 2 ? "(max-width: 560px) 100vw, 400px" : "(max-width: 560px) 100vw, (max-width: 980px) 50vw, 380px"}
              className="object-cover"
            />
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
