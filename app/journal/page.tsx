import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHalo from "@/components/PageHalo";
import PostList from "@/components/journal/PostList";
import TopicNav from "@/components/journal/TopicNav";
import {SITE} from "@/constants/site";
import {getPosts} from "@/lib/journal";
import {pageMetadata} from "@/lib/meta";
import {abs, authorRef, breadcrumbs, ids, postRef} from "@/lib/schema";

const description =
  "Gift guides and product picks for Velvet & Vanity readers, and notes on the AI tools Adib Hoque builds and films with. Affiliate links are always marked.";

export const metadata = pageMetadata({
  title: "Journal: gift guides, product picks and AI notes",
  description,
  path: "/journal",
  ownImage: true,
  socialTitle: `Journal | ${SITE.name}`,
});

export default function JournalIndex() {
  const posts = getPosts();

  const graph = [
    {
      "@type": "Blog",
      "@id": ids.blog,
      url: abs("/journal"),
      name: `${SITE.name}: Journal`,
      description,
      inLanguage: "en",
      isPartOf: {"@id": ids.website},
      author: authorRef,
      publisher: authorRef,
      blogPost: posts.map(postRef),
    },
    breadcrumbs([
      {name: SITE.name, path: "/"},
      {name: "Journal", path: "/journal"},
    ]),
  ];

  return (
    <main className="relative isolate">
      <JsonLd graph={graph} />
      <PageHalo />
      <div className="shell pb-24 pt-32 sm:pb-32 sm:pt-40">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 data-split className="display sheen-text text-[clamp(2.75rem,12vw,10rem)] lg:col-span-12">
            Journal
          </h1>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="lead max-w-[36ch] text-[1.4rem] leading-[1.45] text-text">{SITE.journal.intro}</p>
            <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-dim">
              Posts marked with an affiliate note earn me a commission when you buy
              through their links. {SITE.amazonDisclosure}{" "}
              <Link href="/disclosure" className="link font-bold text-text">
                Read the disclosure
              </Link>
              .
            </p>
          </div>
        </header>

        <div className="mt-14 lg:mt-20">
          <TopicNav current="all" />
        </div>

        <div className="mt-10">
          <PostList posts={posts} />
        </div>
      </div>
    </main>
  );
}
