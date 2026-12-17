import Link from "next/link";
import FrameDeck from "@/components/main/FrameDeck";
import {SITE} from "@/constants/site";

const delay = (ms: number) => ({["--d" as string]: `${ms}ms`});

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-velvet">
      <div className="shell grid gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
        <div className="flex flex-col justify-between lg:col-span-6">
          <h1
            id="hero-title"
            className="display text-[clamp(4.5rem,22vw,9rem)] lg:text-[min(10.5vw,9.25rem)]"
          >
            <span className="rise block">Adib</span>
            <span className="rise block" style={delay(90)}>
              Hoque
            </span>
          </h1>

          <div className="mt-10 lg:mt-0">
            <p
              className="rise max-w-[36ch] font-serif text-xl leading-[1.55] text-blush sm:text-[1.375rem]"
              style={delay(180)}
            >
              {SITE.hero.lede}
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={delay(260)}>
              <Link href={SITE.hero.primary.href} className="btn-rose">
                {SITE.hero.primary.label}
              </Link>
              <Link href={SITE.hero.secondary.href} className="btn-ghost-dark">
                {SITE.hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <FrameDeck />
        </div>
      </div>

      {/* What I do, as an index into the page. */}
      <nav aria-label="What I do" className="border-t border-line-dark">
        <ul className="shell grid sm:grid-cols-3">
          {SITE.practices.map((p, i) => (
            <li
              key={p.verb}
              className={`border-line-dark ${
                i > 0 ? "border-t sm:border-l sm:border-t-0" : ""
              }`}
            >
              <Link
                href={p.href}
                className={`group block py-7 sm:py-9 ${
                  i > 0 ? "sm:pl-8" : ""
                } ${i < 2 ? "sm:pr-8" : ""}`}
              >
                <span className="title block text-[2rem] text-blush transition-colors group-hover:text-rose sm:text-[2.25rem]">
                  {p.verb}
                </span>
                <span className="mt-2 block max-w-[34ch] text-[15px] leading-relaxed text-muted-dark">
                  {p.line}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
