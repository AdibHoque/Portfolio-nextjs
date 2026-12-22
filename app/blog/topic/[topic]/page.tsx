import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import Awning from "@/components/Awning";
import JsonLd from "@/components/JsonLd";
import Cover from "@/components/blog/Cover";
import Rack from "@/components/blog/Rack";
import TopicNav from "@/components/blog/TopicNav";
import {SITE} from "@/constants/site";
import {formatDate, getPosts, topicById, topics} from "@/lib/blog";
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
    path: `/blog/topic/${topic.id}`,
    imageAlt: `${topic.label}, a topic on the blog of ${SITE.name}`,
  });
}

export default function TopicPage({params}: {params: {topic: string}}) {
  const topic = topicById(params.topic);
  if (!topic) notFound();
  const posts = getPosts().filter((p) => p.topic === topic.id);

  const url = abs(`/blog/topic/${topic.id}`);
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
      {name: "Blog", path: "/blog"},
      {name: topic.label, path: `/blog/topic/${topic.id}`},
    ]),
  ];

  const others = getPosts().filter((p) => p.topic !== topic.id);

  return (
    <main>
      <JsonLd graph={graph} />

      <section
        data-yellow-top={topic.paper === "butter" ? "" : undefined}
        className="room room-stock relative overflow-hidden pt-24 sm:pt-32"
        style={{"--paper": `var(--${topic.paper})`} as React.CSSProperties}
      >
        <div className="shell relative grid items-end lg:min-h-[25rem] lg:grid-cols-12">
          <div className="relative z-[1] pb-16 lg:col-span-7 lg:pb-24">
            <p>
              <Link href="/blog" className="link font-semibold">
                Blog
              </Link>
            </p>
            <h1 className="cut cut-xl mt-5">{topic.label}</h1>
            <p className="lead mt-6 max-w-[34ch]">{topic.blurb}</p>
          </div>
          {/* The topic's drawing stands behind the awning. */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[3%] hidden w-[31rem] lg:block">
            <Image src={`/covers/${topic.id}.svg`} alt="" width={600} height={900} priority className="absolute top-[-12rem] h-auto w-full" />
          </div>
        </div>
      </section>

      <section aria-label={`Posts about ${topic.label}`} className="room room-paper relative overflow-x-clip pb-24 sm:pb-32">
        <Awning />
        <div className="shell pt-12 sm:pt-16">
          <TopicNav current={topic.id} />

          {posts.length > 0 ? (
            <ul className="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-2">
              {posts.map((p) => (
                <li key={p.slug} className="group relative grid grid-cols-[7.5rem_1fr] gap-6 sm:grid-cols-[13rem_1fr] sm:gap-9">
                  <Cover post={p} sizes="(min-width: 640px) 13rem, 7.5rem" className="transition-[translate,rotate] duration-500 ease-settle group-hover:-translate-y-2 group-hover:-rotate-1" />
                  <div className="self-center">
                    <h2 className="text-[clamp(1.3rem,2.1vw,1.75rem)] font-bold leading-[1.14] tracking-[-0.012em]">
                      <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-[1.0625rem] leading-normal text-soft max-sm:hidden">{p.description}</p>
                    <p className="mt-3 text-[1rem] text-soft">
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lead mt-14">No posts here yet. The first one is on its way.</p>
          )}

          {others.length > 0 && (
            <div className="mt-24 sm:mt-28">
              <h2 className="cut cut-md">More from the blog</h2>
              <div className="mt-10">
                <Rack posts={others.slice(0, 5)} heading="h3" />
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
