import Image from "next/image";
import Link from "next/link";
import css from "./About.module.css";
import {FAQ, SITE} from "@/constants/site";

// Who Adib is, the three hats he wears, and the questions people ask. The answers
// are native disclosure rows: no script, and the text stays in the page for
// search engines and AI assistants (app/page.tsx sends the same text as
// FAQPage data).
export default function About() {
  // The first sentence leads; the rest follows beside it.
  const [first, rest] = splitFirst(SITE.about.statement);

  return (
    <section id="about" aria-labelledby="about-title" className="room room-paper relative z-[8] overflow-x-clip py-24 sm:py-32">
      <div className="shell">
        <h2 id="about-title" className="cut cut-xl">
          {SITE.about.title}
        </h2>
        <div className="mt-8 grid gap-x-16 gap-y-8 sm:mt-10 lg:grid-cols-12">
          <p className="text-[clamp(1.55rem,2.7vw,2.45rem)] font-semibold leading-[1.22] tracking-[-0.012em] lg:col-span-7">{first}</p>
          <p className="lead max-w-[42ch] text-soft lg:col-span-5 lg:pt-2">{rest}</p>
        </div>

        <div className="mt-24 sm:mt-32">
          <h2 className="cut cut-lg">{SITE.hats.title}</h2>
          <p className="lead mt-5 max-w-[50ch] text-soft">{SITE.hats.intro}</p>
          <ul className={`mt-14 sm:mt-20 ${css.hats}`}>
            {SITE.abilities.map((a) => (
              <li key={a.id}>
                <span aria-hidden className={css.peg}>
                  <Image src={`/hats/${a.id}.svg`} alt="" width={520} height={400} className={css.hat} />
                </span>
                <div>
                  <h3 className="cut cut-md">{a.role}</h3>
                  <p className="mt-3 text-soft">{a.line}</p>
                  <dl className={css.kit}>
                    <div>
                      <dt>Makes</dt> <dd>{a.makes}</dd>
                    </div>
                    <div>
                      <dt>With</dt> <dd>{a.tools.join(", ")}</dd>
                    </div>
                  </dl>
                  <Link href={a.link.href} className="link font-semibold">
                    {a.link.label}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div id="faq" className="mt-24 grid scroll-mt-8 gap-x-16 gap-y-8 sm:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="cut cut-lg">Questions</h2>
              <p className="mt-5 max-w-[30ch] text-soft">
                Short answers to what people ask me most. For anything else,{" "}
                <a href="#contact" className="link font-semibold text-ink">
                  write to me
                </a>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} className={css.row}>
                <summary>
                  <h3>{f.q}</h3>
                  <span aria-hidden className={css.sign} />
                </summary>
                <div className={css.answer}>
                  <p>{f.a}</p>
                  {f.link && (
                    <p className="mt-3">
                      {f.link.href.startsWith("http") ? (
                        <a href={f.link.href} target="_blank" rel="me noopener" className="link font-semibold">
                          {f.link.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={f.link.href} className="link font-semibold">
                          {f.link.label}
                        </Link>
                      )}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function splitFirst(text: string): [string, string] {
  const end = text.indexOf(". ") + 1;
  return [text.slice(0, end), text.slice(end + 1)];
}
