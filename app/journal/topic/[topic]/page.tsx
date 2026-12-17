import type {Metadata} from "next";
import {notFound} from "next/navigation";
import PostList from "@/components/journal/PostList";
import TopicNav from "@/components/journal/TopicNav";
import {SITE} from "@/constants/site";
import {getPosts, topicById, topics} from "@/lib/journal";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({topic: t.id}));
}

export function generateMetadata({params}: {params: {topic: string}}): Metadata {
  const topic = topicById(params.topic);
  if (!topic) return {};
  const title = `${topic.label} in the journal`;
  return {
    title,
    description: topic.blurb,
    alternates: {canonical: `/journal/topic/${topic.id}`},
    openGraph: {
      type: "website",
      url: `${SITE.url}/journal/topic/${topic.id}`,
      title: `${title} | ${SITE.name}`,
      description: topic.blurb,
    },
  };
}

export default function TopicPage({params}: {params: {topic: string}}) {
  const topic = topicById(params.topic);
  if (!topic) notFound();
  const posts = getPosts().filter((p) => p.topic === topic.id);

  return (
    <main className="on-blush">
      <div className="shell pb-24 pt-14 sm:pb-32 sm:pt-20">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="display text-[clamp(3.25rem,11vw,7.5rem)] lg:col-span-7">
            {topic.label}
          </h1>
          <p className="max-w-[44ch] font-serif text-lg leading-[1.65] lg:col-span-5">
            {topic.blurb}
          </p>
        </header>

        <div className="mt-12 lg:mt-16">
          <TopicNav current={topic.id} />
        </div>

        <div className="mt-10">
          {posts.length > 0 ? (
            <PostList posts={posts} showTopic={false} />
          ) : (
            <p className="border-t border-line pt-8 font-serif text-lg text-muted">
              No posts here yet. The first one is on its way.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
