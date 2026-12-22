import {SITE} from "@/constants/site";
import {topicById} from "@/lib/blog";
import {renderCard} from "@/lib/og";

// The blog's share card, drawn once at build time.
export const dynamic = "force-static";

export function GET() {
  return renderCard({
    paper: "butter",
    title: "Blog",
    line: SITE.journal.intro,
    art: ["beauty", "making-films", "home"].map((id) => {
      const t = topicById(id)!;
      return {topic: t.id, label: t.label, paper: t.paper};
    }),
  });
}
