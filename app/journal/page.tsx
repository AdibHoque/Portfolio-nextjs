import type {Metadata} from "next";
import Link from "next/link";
import PageHalo from "@/components/PageHalo";
import PostList from "@/components/journal/PostList";
import TopicNav from "@/components/journal/TopicNav";
import {SITE} from "@/constants/site";
import {getPosts} from "@/lib/journal";

const description =
  "Beauty and home picks for Velvet & Vanity readers, and notes on the AI tools Adib Hoque builds and films with.";

export const metadata: Metadata = {
  title: "Journal",
  description,
  alternates: {canonical: "/journal"},
  openGraph: {
    type: "website",
    url: `${SITE.url}/journal`,
    title: `Journal | ${SITE.name}`,
    description,
  },
};

export default function JournalIndex() {
  const posts = getPosts();

  return (
    <main className="relative isolate">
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
