import { BUSINESS, telHref } from "@/content/business";

export function TopBar() {
  return (
    <div className="topbar">
      🚨 24/7 Emergency Bee Removal<span className="dot">•</span>
      <a href={telHref}>Call {BUSINESS.phone}</a>
      <span className="dot">•</span>All of {BUSINESS.county}
    </div>
  );
}
