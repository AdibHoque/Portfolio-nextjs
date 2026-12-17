import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import PageHalo from "@/components/PageHalo";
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
    <main className="relative isolate">
      <PageHalo />
      <div className="shell pb-24 pt-32 sm:pb-32 sm:pt-40">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-12">
            <p className="text-[15px]">
              <Link href="/journal" className="link text-dim">
                Journal
              </Link>
            </p>
            <h1 data-split className="display mt-4 text-[clamp(2.5rem,8vw,7rem)]">
              {topic.label}
            </h1>
          </div>
          <p className="lead max-w-[36ch] text-[1.4rem] leading-[1.45] text-dim lg:col-span-6 lg:col-start-7">{topic.blurb}</p>
        </header>

        <div className="mt-14 lg:mt-20">
          <TopicNav current={topic.id} />
        </div>

        <div className="mt-10">
          {posts.length > 0 ? (
            <PostList posts={posts} showTopic={false} />
          ) : (
            <p className="border-t border-line pt-8 font-serif text-lg text-dim">
              No posts here yet. The first one is on its way.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
