import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHalo from "@/components/PageHalo";
import PostList from "@/components/journal/PostList";
import TopicNav from "@/components/journal/TopicNav";
import {SITE} from "@/constants/site";
import {getPosts, topicById, topics} from "@/lib/journal";
import {pageMetadata} from "@/lib/meta";
import {abs, breadcrumbs, ids, postRef} from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({topic: t.id}));
}

export function generateMetadata({params}: {params: {topic: string}}): Metadata {
  const topic = topicById(params.topic);
  if (!topic) return {};
  return pageMetadata({
    title: topic.title,
    description: topic.description,
    path: `/journal/topic/${topic.id}`,
    ownImage: true,
  });
}

export default function TopicPage({params}: {params: {topic: string}}) {
  const topic = topicById(params.topic);
  if (!topic) notFound();
  const posts = getPosts().filter((p) => p.topic === topic.id);

  const url = abs(`/journal/topic/${topic.id}`);
  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: topic.title,
      description: topic.description,
      inLanguage: "en",
      isPartOf: {"@id": ids.website},
      about: topic.label,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({"@type": "ListItem", position: i + 1, item: postRef(p)})),
      },
    },
    breadcrumbs([
      {name: SITE.name, path: "/"},
      {name: "Journal", path: "/journal"},
      {name: topic.label, path: `/journal/topic/${topic.id}`},
    ]),
  ];

  return (
    <main className="relative isolate">
      <JsonLd graph={graph} />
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
