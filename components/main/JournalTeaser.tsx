import Link from "next/link";
import PostList from "@/components/journal/PostList";
import {SITE} from "@/constants/site";
import {getPosts} from "@/lib/journal";

export default function JournalTeaser() {
  const posts = getPosts().slice(0, 4);

  return (
    <section id="journal" aria-labelledby="journal-title" className="on-blush">
      <div className="shell py-20 sm:py-28">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="journal-title"
            className="title text-[clamp(2.75rem,7vw,5.25rem)] lg:col-span-7"
          >
            {SITE.journal.title}
          </h2>
          <p className="max-w-[46ch] font-serif text-lg leading-[1.65] lg:col-span-5">
            {SITE.journal.intro}
          </p>
        </header>

        <div className="mt-14 lg:mt-20">
          <PostList posts={posts} />
        </div>

        <Link href="/journal" className="btn-ghost mt-10">
          Read every post
        </Link>
      </div>

      <VelvetVanity />
    </section>
  );
}

// The Pinterest brand the journal serves. Its own room: petal, and the
// brand's name set in Literata italic as a wordmark.
function VelvetVanity() {
  return (
    <div className="bg-petal">
      <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-10">
        <h3 className="font-serif text-[clamp(3rem,8vw,6.5rem)] italic leading-[0.95] tracking-[-0.03em] text-wine lg:col-span-7">
          {SITE.velvet.name}
        </h3>
        <div className="lg:col-span-5">
          <p className="max-w-[44ch] font-serif text-lg leading-[1.65]">{SITE.velvet.line}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {SITE.socials.pinterest && (
              <a
                href={SITE.socials.pinterest}
                target="_blank"
                rel="noopener"
                className="btn-wine"
              >
                Follow on Pinterest
              </a>
            )}
            <Link href="/journal/topic/beauty" className="btn-ghost">
              Read the beauty picks
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
