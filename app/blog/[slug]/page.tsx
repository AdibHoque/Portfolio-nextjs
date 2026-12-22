import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import Awning from "@/components/Awning";
import JsonLd from "@/components/JsonLd";
import AffiliateNote from "@/components/blog/AffiliateNote";
import Contents from "@/components/blog/Contents";
import Cover from "@/components/blog/Cover";
import css from "@/components/blog/Post.module.css";
import PinFan from "@/components/blog/PinFan";
import ProductCard from "@/components/blog/ProductCard";
import Rack from "@/components/blog/Rack";
import {SITE} from "@/constants/site";
import {formatDate, getPost, getPosts, outline, pinned, productAnchor, renderBody, topicById} from "@/lib/blog";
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
    imageAlt: `${post.title}, on the blog of ${SITE.name}`,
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
  ].slice(0, 4);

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

  const products = pinned(post);
  const contents = [...outline(post), ...(post.faq.length ? [{id: "faq", text: "Quick answers"}] : [])];

  return (
    <main>
      <JsonLd graph={graph} />

      <article>
        <header
          data-yellow-top={topic.paper === "butter" ? "" : undefined}
          className="room room-stock relative z-[2] overflow-x-clip pt-24 sm:pt-32"
          style={{"--paper": `var(--${topic.paper})`} as React.CSSProperties}
        >
          <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 lg:pb-16">
              <nav aria-label="Breadcrumb">
                <ol className="flex gap-2.5 font-semibold">
                  <li>
                    <Link href="/blog" className="link">
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href={`/blog/topic/${topic.id}`} className="link">
                      {topic.label}
                    </Link>
                  </li>
                </ol>
              </nav>
              <h1 className="cut mt-7 text-[clamp(2.35rem,4.6vw,4.1rem)] !leading-[0.98] tracking-[-0.016em]">{post.title}</h1>
              <p className="lead mt-6 max-w-[46ch]">{post.description}</p>
              <p className="mt-6 text-[1.0313rem] text-soft">
                By {SITE.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date && (
                  <>
                    , updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </>
                )}
                . {post.readingMinutes} minute read.
              </p>
            </div>

            <div className={`-mb-16 lg:col-span-5 lg:-mb-14 ${css.picture}`}>
              {products.length > 0 ? (
                <PinFan
                  pins={products.map((p) => p.pin)}
                  hrefs={products.map((p) => `#${productAnchor(p)}`)}
                  sizes="(min-width: 1024px) 16vw, 38vw"
                  className="mx-auto w-[92%] max-w-[32rem] lg:w-full lg:max-w-none"
                  priority
                />
              ) : (
                <Cover post={post} sizes="17.5rem" className={css.cover} priority />
              )}
            </div>
          </div>
        </header>

        <div className="room room-paper relative pb-24 pt-28 sm:pb-32 lg:pt-32">
          <div className={`shell ${css.layout}`}>
            <Contents items={contents} />

            <div className="min-w-0">
              {post.affiliate && (
                <div className="mb-10">
                  <AffiliateNote />
                </div>
              )}

              {segments.map((s, i) =>
                s.kind === "html" ? (
                  <div key={i} className="prose-post" dangerouslySetInnerHTML={{__html: s.html}} />
                ) : (
                  <ProductCard key={i} product={s.product} />
                )
              )}

              {post.faq.length > 0 && (
                <section aria-labelledby="faq" className="mt-20">
                  <h2 id="faq" className="cut cut-md scroll-mt-6">
                    Quick answers
                  </h2>
                  <dl className={`mt-7 ${css.answers}`}>
                    {post.faq.map((f) => (
                      <div key={f.q}>
                        <dt>{f.q}</dt>
                        <dd>{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <p className="mt-14 text-soft">
                Written by{" "}
                <Link href="/#about" className="link font-semibold text-ink">
                  {SITE.name}
                </Link>
                . Questions or corrections?{" "}
                <a href={`mailto:${SITE.email}`} className="link font-semibold text-ink">
                  Email me
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="more-title" className="room room-shop relative overflow-x-clip pb-24 sm:pb-28">
          <Awning className="-mt-8" />
          <div className="shell pt-12 sm:pt-16">
            <h2 id="more-title" className="cut cut-lg">
              Keep reading
            </h2>
            <div className="mt-12 sm:mt-14">
              <Rack posts={related} columns={4} heading="h3" />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
