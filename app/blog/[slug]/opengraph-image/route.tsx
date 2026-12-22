import {getPost, getPosts, pinned, topicById} from "@/lib/blog";
import {renderCard} from "@/lib/og";

// This post's share card, drawn once at build time. A route of its own
// rather than an `opengraph-image.tsx` file: on dynamic paths Next 13 renders
// that kind on every request, on a server that doesn't carry the pictures.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({slug: p.slug}));
}

export function GET(_: Request, {params}: {params: {slug: string}}) {
  const post = getPost(params.slug)!;
  const topic = topicById(post.topic)!;
  const pins = pinned(post).slice(0, 3);
  return renderCard({
    paper: topic.paper,
    kicker: topic.label,
    title: post.title,
    art: pins.length > 0 ? pins.map((p) => ({pin: p.pin.image})) : [{topic: topic.id, label: topic.label, paper: topic.paper}],
  });
}
