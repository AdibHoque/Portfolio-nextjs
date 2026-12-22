import Image from "next/image";
import Link from "next/link";
import Awning from "@/components/Awning";
import css from "./Shop.module.css";
import {SITE} from "@/constants/site";
import {getPosts, topicById} from "@/lib/blog";

// The affiliate brand as a shop front. The window always shows the newest
// guide that has Velvet & Vanity pins; the pins lead to that guide, where the
// disclosure comes before any shopping link. Beside it, the newest posts.
export default function Shop() {
  const posts = getPosts();
  const guide = posts.find((p) => p.products.some((x) => x.pin));
  const pins = guide?.products.flatMap((p) => (p.pin ? [p.pin] : [])).slice(0, 3) ?? [];
  const latest = posts.filter((p) => p !== guide).slice(0, 4);

  return (
    <section id="picks" aria-labelledby="picks-title" className={`room room-shop pb-28 sm:pb-36 ${css.shop}`}>
      <Awning className="-mt-8" />

      <div className="shell pt-14 sm:pt-20">
        <h2 id="picks-title" className="cut cut-xl">
          {SITE.velvet.name}
        </h2>
        <p className="lead mt-6 max-w-[52ch] sm:mt-8">{SITE.velvet.line}</p>

        <div className="mt-14 grid gap-x-16 gap-y-20 sm:mt-16 lg:grid-cols-12">
          {guide && (
            <div className="px-[0.7rem] lg:col-span-7">
              <div className={css.window}>
                <ul className={css.pins}>
                  {pins.map((pin, i) => (
                    <li key={pin.image} className={css.sway} style={{"--sway": `${[3.4, -2.6, 3][i]}deg`} as React.CSSProperties}>
                      <Link
                        href={`/blog/${guide.slug}`}
                        className={css.hang}
                        style={{"--string": ["3.25rem", "5.75rem", "2.5rem"][i]} as React.CSSProperties}
                      >
                        <span className={css.pin}>
                          <Image src={pin.image} alt={pin.alt} width={pin.width} height={pin.height} sizes="(min-width: 1024px) 16vw, 28vw" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-14 text-[1.25rem] font-bold leading-snug">
                In the window:{" "}
                <Link href={`/blog/${guide.slug}`} className="link">
                  {guide.title}
                </Link>
              </p>
            </div>
          )}

          <div className="lg:col-span-5">
            <h3 className="cut cut-md">New on the blog</h3>
            <ul className={`mt-4 ${css.posts}`}>
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className={css.post}>
                    <b>
                      <i>{p.title}</i>
                    </b>
                    <span>{topicById(p.topic)?.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link href="/blog" className="btn">
                Read the blog
              </Link>
              {SITE.socials.pinterest && (
                <a href={SITE.socials.pinterest} target="_blank" rel="me noopener" className="btn btn-paper">
                  Follow on Pinterest
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
