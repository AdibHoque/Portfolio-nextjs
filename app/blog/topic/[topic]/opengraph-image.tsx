import {SITE} from "@/constants/site";
import {topicById, topics} from "@/lib/blog";
import {ogSize, renderCard} from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `A topic in the blog of ${SITE.name}`;
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({topic: t.id}));
}

export default function TopicImage({params}: {params: {topic: string}}) {
  const topic = topicById(params.topic);
  return renderCard({
    kicker: "From the blog",
    title: topic?.label ?? "Blog",
    line: topic?.blurb ?? SITE.journal.intro,
  });
}
