import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import JsonLd from "@/components/JsonLd";
import AffiliateNote from "@/components/blog/AffiliateNote";
import PostCard from "@/components/blog/PostCard";
import PageHalo from "@/components/PageHalo";
import ProductCard from "@/components/blog/ProductCard";
import {SITE} from "@/constants/site";
import {formatDate, getPost, getPosts, renderBody, topicById} from "@/lib/blog";
import {pageMetadata} from "@/lib/meta";
import {abs, authorRef, breadcrumbs, ids} from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({slug: p.slug}));
}

export function generateMetadata({params}: {params: {slug: string}}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    ownImage: true,
    socialTitle: post.title,
    article: {
      published: post.date,
      modified: post.updated ?? post.date,
      section: topicById(post.topic)?.label,
    },
  });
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

  const url = abs(`/blog/${post.slug}`);
  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      url,
      mainEntityOfPage: url,
      image: [
        {"@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630},
        ...post.products.flatMap((p) =>
          p.pin
            ? [{"@type": "ImageObject", url: abs(p.pin.image), width: p.pin.width, height: p.pin.height, caption: p.pin.alt}]
            : []
        ),
      ],
      articleSection: topic.label,
      wordCount: post.words,
      inLanguage: "en",
      author: authorRef,
      publisher: authorRef,
      isPartOf: {"@type": "Blog", "@id": ids.blog, name: `${SITE.name}: Blog`, url: abs("/blog")},
    },
    ...(post.faq.length
      ? [
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            url,
            isPartOf: {"@id": `${url}#article`},
            mainEntity: post.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {"@type": "Answer", text: f.a},
            })),
          },
        ]
      : []),
    breadcrumbs([
      {name: SITE.name, path: "/"},
      {name: "Blog", path: "/blog"},
      {name: topic.label, path: `/blog/topic/${topic.id}`},
      {name: post.title, path: `/blog/${post.slug}`},
    ]),
  ];

  return (
    <main className="relative isolate">
      <PageHalo />
      <JsonLd graph={graph} />

      <article className="shell pb-20 pt-32 sm:pt-40">
        <div className="mx-auto max-w-[46rem]">
          <p className="flex flex-wrap items-center gap-3 text-[15px]">
            <Link href="/blog" className="link text-dim">
              Blog
            </Link>
            <Link href={`/blog/topic/${topic.id}`} className="chip hover:text-text">
              {topic.label}
            </Link>
          </p>

          <h1 className="title mt-8 text-[clamp(2.5rem,6.5vw,4.75rem)]">{post.title}</h1>
          <p className="lead mt-7 text-[1.45rem] leading-[1.45] text-dim">{post.description}</p>

          <p className="mt-8 flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-[14px] text-faint">
            <span>
              By {SITE.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <>
                  , updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </>
              )}
            </span>
            <span>{post.readingMinutes} minute read</span>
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

          {post.faq.length > 0 && (
            <section aria-labelledby="faq-title" className="mt-16">
              <h2 id="faq-title" className="title text-[clamp(1.9rem,4vw,2.6rem)]">
                Quick answers
              </h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {post.faq.map((f) => (
                  <div key={f.q} className="py-5">
                    <dt className="font-sans text-[1.1rem] font-bold leading-snug text-text">{f.q}</dt>
                    <dd className="mt-2 font-serif text-[17px] leading-[1.65] text-dim">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <p className="mt-14 border-t border-line pt-6 text-[15px] text-dim">
            Written by{" "}
            <Link href="/#about" className="link font-bold text-text">
              {SITE.name}
            </Link>
            . Questions or corrections?{" "}
            <a href={`mailto:${SITE.email}`} className="link font-bold text-text">
              Email me
            </a>
            .
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="more-title" className="shell pb-24 sm:pb-32">
          <h2 id="more-title" data-split className="display text-[clamp(2.5rem,6vw,5rem)]">
            Keep reading
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
