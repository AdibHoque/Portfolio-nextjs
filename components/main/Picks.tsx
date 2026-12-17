import Link from "next/link";
import Magnetic from "@/components/fx/Magnetic";
import {SITE} from "@/constants/site";
import PostCard from "@/components/journal/PostCard";
import {getPosts} from "@/lib/journal";

// The affiliate side: the Velvet & Vanity wordmark at full size, then the
// latest guides from the journal.
export default function Picks() {
  const posts = getPosts().slice(0, 3);

  return (
    <section id="picks" aria-labelledby="picks-title" className="relative overflow-x-clip py-28 sm:py-36">
      {/* A soft foil wash behind the wordmark. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90vh]"
        style={{
          background:
            "radial-gradient(50% 55% at 20% 30%, rgba(255,139,209,0.16), transparent 70%), radial-gradient(45% 50% at 85% 20%, rgba(255,217,138,0.12), transparent 70%)",
        }}
      />

      <div className="shell">
        <h2 id="picks-title" className="sr-only">
          {SITE.picks.title}
        </h2>
        <p
          aria-hidden
          data-reveal
          className="foil-text whitespace-nowrap font-serif text-[clamp(3.6rem,13.5vw,13rem)] italic leading-[0.95] tracking-[-0.03em]"
          style={{fontVariationSettings: '"SOFT" 100, "opsz" 144', fontWeight: 400}}
        >
          {SITE.velvet.name}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p data-reveal className="max-w-[46ch] text-[18px] leading-relaxed text-dim lg:col-span-6">
            <span className="font-bold text-text">{SITE.velvet.name}</span> is my Pinterest brand for beauty and home
            finds. {SITE.picks.intro}
          </p>
          <div data-reveal className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            {SITE.socials.pinterest && (
              <Magnetic>
                <a href={SITE.socials.pinterest} target="_blank" rel="me noopener" className="btn-foil">
                  Follow on Pinterest
                </a>
              </Magnetic>
            )}
            <Magnetic>
              <Link href="/journal" className="btn-glass">
                Read the journal
              </Link>
            </Magnetic>
          </div>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal data-delay={String(i * 0.1)}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
