import Link from "next/link";
import Awning from "@/components/Awning";
import JsonLd from "@/components/JsonLd";
import Cover from "@/components/blog/Cover";
import PinFan from "@/components/blog/PinFan";
import Rack from "@/components/blog/Rack";
import TopicNav from "@/components/blog/TopicNav";
import {SITE} from "@/constants/site";
import {getPosts, pinned} from "@/lib/blog";
import {pageMetadata} from "@/lib/meta";
import {abs, authorRef, breadcrumbs, ids, postRef} from "@/lib/schema";

const description =
  "Gift guides and product picks for Velvet & Vanity readers, and notes on the AI tools Adib Hoque builds and films with. Affiliate links are always marked.";

export const metadata = pageMetadata({
  title: "Blog: gift guides, product picks and AI notes",
  description,
  path: "/blog",
  imageAlt: `The blog of ${SITE.name}: gift guides, product picks and notes on AI tools`,
  socialTitle: `Blog | ${SITE.name}`,
});

export default function BlogIndex() {
  const posts = getPosts();

  const graph = [
    {
      "@type": "Blog",
      "@id": ids.blog,
      url: abs("/blog"),
      name: `${SITE.name}: Blog`,
      description,
      inLanguage: "en",
      isPartOf: {"@id": ids.website},
      author: authorRef,
      publisher: authorRef,
      blogPost: posts.map(postRef),
    },
    breadcrumbs([
      {name: SITE.name, path: "/"},
      {name: "Blog", path: "/blog"},
    ]),
  ];

  // The newest post stands in front of the shop; the rest are on the shelf.
  const [latest, ...rest] = posts;
  const pins = pinned(latest).map((p) => p.pin);

  return (
    <main>
      <JsonLd graph={graph} />

      <section data-yellow-top className="room room-shop relative z-0 overflow-x-clip pt-24 sm:pt-32">
        <div className="shell grid items-end gap-x-12 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pb-20">
            <h1 className="cut text-[clamp(5rem,15vw,14rem)] !leading-[0.8] tracking-[-0.03em]">Blog</h1>
            <p className="lead mt-8 max-w-[38ch] sm:mt-14">{SITE.journal.intro}</p>

            <div className="mt-10 max-w-[34rem] border-t-2 border-ink pt-6 sm:mt-12">
              <p className="font-semibold">The latest</p>
              <h2 className="mt-1 max-w-[24ch] text-[clamp(1.5rem,2.3vw,2rem)] font-bold leading-[1.14] tracking-[-0.012em]">
                <Link href={`/blog/${latest.slug}`} className="link">
                  {latest.title}
                </Link>
              </h2>
              <p className="mt-6">
                <Link href={`/blog/${latest.slug}`} className="btn">
                  Read it
                  <span className="sr-only">: {latest.title}</span>
                </Link>
              </p>
            </div>
          </div>

          {/* The same link as the title, for a mouse or a thumb. */}
          <Link
            href={`/blog/${latest.slug}`}
            tabIndex={-1}
            aria-hidden
            className="mx-auto -mb-10 mt-14 block w-[92%] max-w-[34rem] lg:col-span-6 lg:-mb-12 lg:mt-0 lg:w-full lg:max-w-none"
          >
            {pins.length > 0 ? (
              <PinFan pins={pins} sizes="(min-width: 1024px) 19vw, 40vw" priority />
            ) : (
              <Cover post={latest} sizes="(min-width: 1024px) 26vw, 60vw" className="mx-auto max-w-[22rem] rotate-3" priority />
            )}
          </Link>
        </div>
      </section>

      <section aria-label="All posts" className="room room-paper relative z-[1] overflow-x-clip pb-24 sm:pb-32">
        <Awning />
        <div className="shell pt-12 sm:pt-16">
          <TopicNav current="all" />
          <div className="mt-12 sm:mt-14">
            <Rack posts={rest} />
          </div>
          <p className="mt-16 max-w-[62ch] text-[1.0625rem] text-soft sm:mt-20">
            Posts marked with an affiliate note earn me a commission when you buy through their links.{" "}
            {SITE.amazonDisclosure}{" "}
            <Link href="/disclosure" className="link font-semibold text-ink">
              Read the disclosure
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
