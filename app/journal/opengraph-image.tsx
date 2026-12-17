import {SITE} from "@/constants/site";
import {ogSize, renderCard} from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `The journal of ${SITE.name}: gift guides, product picks and notes on AI tools`;

export default function JournalImage() {
  return renderCard({
    kicker: `From ${SITE.name}`,
    title: "Journal",
    line: SITE.journal.intro,
  });
}
