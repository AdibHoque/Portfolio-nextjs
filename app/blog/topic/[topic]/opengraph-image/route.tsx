import {topicById, topics} from "@/lib/blog";
import {renderCard} from "@/lib/og";

// This topic's share card, drawn once at build time (see the post's).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({topic: t.id}));
}

export function GET(_: Request, {params}: {params: {topic: string}}) {
  const topic = topicById(params.topic)!;
  return renderCard({
    paper: topic.paper,
    kicker: "From the blog",
    title: topic.label,
    line: topic.blurb,
    art: [{topic: topic.id, label: topic.label, paper: topic.paper}],
  });
}
