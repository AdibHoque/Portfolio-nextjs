import {getPost, getPosts, topicById} from "@/lib/blog";
import {ogSize, renderCard} from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Blog post by Adib Hoque";
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({slug: p.slug}));
}

export default function PostImage({params}: {params: {slug: string}}) {
  const post = getPost(params.slug);
  const topic = post ? topicById(post.topic)?.label : undefined;
  return renderCard({
    kicker: topic ? `${topic}, from the blog` : "From the blog",
    title: post?.title ?? "Blog",
    line: "Adib Hoque",
  });
}
