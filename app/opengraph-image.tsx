import {SITE} from "@/constants/site";
import {ogSize, renderCard} from "@/lib/og";

// Static route, generated once at build time. Feeds og:image and
// twitter:image, and the Person schema's `image`.
export const alt = `${SITE.name}, ${SITE.jobTitle}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderCard({
    kicker: "Build. Film. Recommend.",
    title: SITE.name,
    line: SITE.tagline,
  });
}
