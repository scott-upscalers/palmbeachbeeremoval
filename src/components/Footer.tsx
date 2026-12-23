import Link from "next/link";
import { Brand } from "./Brand";
import { BusinessName } from "./BusinessName";
import { FEATURED_AREAS } from "@/content/areas";
import { BUSINESS, fullAddress, telHref } from "@/content/business";
import { SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand tagline={false} className="foot-brand" />
            <p style={{ marginTop: 14 }}>
              Live honey bee removal and relocation for homes and businesses in all 39 cities and towns of{" "}
              {BUSINESS.county}. Led by beekeeper {BUSINESS.owner}, founder of {BUSINESS.parentBrand}.
            </p>
            <p>
              <strong style={{ color: "#fff" }}>Open 24/7/365</strong>
              <br />
              <a href={telHref} style={{ color: "var(--color-honey)", fontWeight: 800 }}>
                📞 {BUSINESS.phone}
              </a>
              <br />
              {fullAddress}
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link href={PATHS.service(s.slug)}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link href={PATHS.services}>All services →</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Service Areas</h3>
            <ul>
              {FEATURED_AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={PATHS.area(a.slug)}>{a.name}</Link>
                </li>
              ))}
              <li>
                <Link href={PATHS.areas}>All 39 areas →</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href={PATHS.about}>About {BUSINESS.owner}</Link>
              </li>
              <li>
                <Link href={PATHS.media}>In the Media</Link>
              </li>
              <li>
                <Link href={PATHS.cost}>Bee Removal Cost</Link>
              </li>
              <li>
                <Link href={PATHS.guides}>Bee Guides</Link>
              </li>
              <li>
                <Link href={PATHS.faq}>FAQ</Link>
              </li>
              <li>
                <Link href={PATHS.contact}>Contact</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            © {year} <BusinessName />. All rights reserved.
          </span>
          <span>
            Built by{" "}
            <a href="https://upscalers.us" target="_blank" rel="noopener">
              Upscalers
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
