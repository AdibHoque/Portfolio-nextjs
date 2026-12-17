import Link from "next/link";
import {FAQ} from "@/constants/site";

// The questions people ask about Adib, as native disclosure rows: no script,
// keyboard ready, and the answers stay in the HTML for search engines and AI
// assistants (the same text feeds the FAQPage schema in app/page.tsx).
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-28 sm:py-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 id="faq-title" data-split className="display text-[clamp(2.25rem,9vw,7rem)] lg:col-span-8 lg:text-[5.4vw]">
            Questions
          </h2>
          <p data-reveal className="lead max-w-[30ch] text-[1.45rem] leading-[1.4] text-dim lg:col-span-4">
            Short answers to the things people ask me most. For anything else,{" "}
            <a href="#contact" className="link text-text">
              write to me
            </a>
            .
          </p>
        </div>

        <div className="mt-14 lg:mt-20">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              data-reveal
              data-delay={String(Math.min(i, 4) * 0.06)}
              className="faq group border-t border-line last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 sm:py-7 [&::-webkit-details-marker]:hidden [&:hover_h3]:text-cyan">
                <h3 className="title text-[clamp(1.35rem,2.6vw,2.15rem)] transition-colors duration-300">{f.q}</h3>
                <span
                  aria-hidden
                  className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-open:border-transparent group-open:bg-[image:var(--foil)]"
                >
                  <span className="absolute h-[2px] w-4 rounded-full bg-text group-open:bg-void" />
                  <span className="absolute h-4 w-[2px] rounded-full bg-text transition-transform duration-300 group-open:rotate-90 group-open:bg-void" />
                </span>
              </summary>

              <div className="faq-a grid pb-9 sm:pr-24 lg:grid-cols-12">
                <div className="lg:col-span-8 lg:col-start-5">
                  <p className="font-serif text-[1.2rem] leading-[1.6] text-dim lg:text-[1.3rem]" style={{fontVariationSettings: '"opsz" 24'}}>
                    {f.a}
                  </p>
                  {f.link &&
                    (f.link.href.startsWith("http") ? (
                      <a href={f.link.href} target="_blank" rel="me noopener" className="link mt-4 inline-block text-[15px] font-bold text-text">
                        {f.link.label}
                      </a>
                    ) : (
                      <Link href={f.link.href} className="link mt-4 inline-block text-[15px] font-bold text-text">
                        {f.link.label}
                      </Link>
                    ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
