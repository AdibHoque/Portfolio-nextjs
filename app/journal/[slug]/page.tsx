import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import AffiliateNote from "@/components/journal/AffiliateNote";
import PostList from "@/components/journal/PostList";
import ProductCard from "@/components/journal/ProductCard";
import {SITE} from "@/constants/site";
import {formatDate, getPost, getPosts, renderBody, topicById} from "@/lib/journal";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({slug: p.slug}));
}

export function generateMetadata({params}: {params: {slug: string}}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const url = `${SITE.url}/journal/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: {canonical: `/journal/${post.slug}`},
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [SITE.url],
      section: topicById(post.topic)?.label,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default function PostPage({params}: {params: {slug: string}}) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const topic = topicById(post.topic)!;
  const segments = renderBody(post);
  const others = getPosts().filter((p) => p.slug !== post.slug);
  const related = [
    ...others.filter((p) => p.topic === post.topic),
    ...others.filter((p) => p.topic !== post.topic),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `${SITE.url}/journal/${post.slug}`,
    mainEntityOfPage: `${SITE.url}/journal/${post.slug}`,
    image: `${SITE.url}/journal/${post.slug}/opengraph-image`,
    articleSection: topic.label,
    author: {"@id": `${SITE.url}/#person`, "@type": "Person", name: SITE.name, url: SITE.url},
    publisher: {"@id": `${SITE.url}/#person`},
    isPartOf: {"@id": `${SITE.url}/#website`},
  };

  return (
    <main className="on-blush">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />

      <article className="shell pb-20 pt-12 sm:pt-16">
        <div className="mx-auto max-w-[44rem]">
          <p className="text-[15px]">
            <Link href="/journal" className="link text-muted">
              Journal
            </Link>
          </p>

          <h1 className="title mt-6 text-[clamp(2.5rem,6.5vw,4.25rem)]">{post.title}</h1>
          <p className="mt-6 font-serif text-[1.3125rem] leading-[1.55] text-muted">
            {post.description}
          </p>

          <p className="mt-8 border-t border-line pt-5 text-[15px] text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>, in{" "}
            <Link href={`/journal/topic/${topic.id}`} className="link text-ink">
              {topic.label}
            </Link>
            . A {post.readingMinutes} minute read.
          </p>

          {post.affiliate && (
            <div className="mt-8">
              <AffiliateNote />
            </div>
          )}

          <div className="mt-10">
            {segments.map((s, i) =>
              s.kind === "html" ? (
                <div
                  key={i}
                  className="prose-journal"
                  dangerouslySetInnerHTML={{__html: s.html}}
                />
              ) : (
                <ProductCard key={i} product={s.product} />
              )
            )}
          </div>

          <p className="mt-14 border-t border-line pt-6 text-[15px] text-muted">
            Written by{" "}
            <Link href="/#about" className="link text-ink">
              {SITE.name}
            </Link>
            . Questions or corrections?{" "}
            <a href={`mailto:${SITE.email}`} className="link text-ink">
              Email me
            </a>
            .
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="more-title" className="shell pb-24 sm:pb-32">
          <h2 id="more-title" className="title text-[2rem] sm:text-[2.5rem]">
            Keep reading
          </h2>
          <div className="mt-8">
            <PostList posts={related} />
          </div>
        </section>
      )}
    </main>
  );
}
