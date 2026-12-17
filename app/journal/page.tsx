import type {Metadata} from "next";
import Link from "next/link";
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
    <main className="on-blush">
      <div className="shell pb-24 pt-14 sm:pb-32 sm:pt-20">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="display text-[clamp(4rem,15vw,9rem)] lg:col-span-7">Journal</h1>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] font-serif text-lg leading-[1.65]">{SITE.journal.intro}</p>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-muted">
              Posts marked with an affiliate note earn me a commission when you buy
              through their links. {SITE.amazonDisclosure}{" "}
              <Link href="/disclosure" className="link text-ink">
                Read the disclosure
              </Link>
              .
            </p>
          </div>
        </header>

        <div className="mt-12 lg:mt-16">
          <TopicNav current="all" />
        </div>

        <div className="mt-10">
          <PostList posts={posts} />
        </div>
      </div>
    </main>
  );
}
