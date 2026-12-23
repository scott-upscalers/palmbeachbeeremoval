import { Fragment } from "react";
import { BusinessName } from "./BusinessName";
import { BUSINESS } from "@/content/business";

/** Plain copy from the data files, with every mention of the business name rendered as <BusinessName>. */
export function LinkedText({ text, linkClassName }: { text: string; linkClassName?: string }) {
  const parts = text.split(BUSINESS.name);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && <BusinessName className={linkClassName} />}
    </Fragment>
  ));
}
