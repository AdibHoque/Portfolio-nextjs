import Image from "next/image";
import Link from "next/link";
import css from "./hero/Hero.module.css";
import Lamp from "./hero/Lamp";
import {LIT, PRINTS, WORDS, boxVars, lampVars, restingShadow, wordVars, type PrintId} from "./hero/scene";
import {SITE} from "@/constants/site";

// The first thing anyone sees: the name cut from paper on a blue wall, three
// real pieces of work pinned up around it (one for each thing Adib does,
// each a link to its section), and a lantern that lights them all.

const prints: {id: PrintId; label: string; href: string; image: string; alt: string; width: number; height: number; sizes: string}[] = [
  {id: "app", ...SITE.hero.prints.app, width: 1660, height: 946, sizes: "(min-width: 820px) 38vw, 70vw"},
  {id: "film", ...SITE.hero.prints.film, width: 1080, height: 1920, sizes: "(min-width: 820px) 13vw, 28vw"},
  {id: "pin", ...SITE.hero.prints.pin, width: 1024, height: 1536, sizes: "(min-width: 820px) 12vw, 26vw"},
];

const layer: Record<PrintId, {print: string; shade: string}> = {
  app: {print: css.app, shade: css.shadeApp},
  film: {print: css.film, shade: css.shadeFilm},
  pin: {print: css.pin, shade: css.shadePin},
};

const letterCount = WORDS.adib.letters.length;

export default function Hero() {
  return (
    <section data-hero aria-label="Introduction" className={`room-wall ${css.hero}`} style={{backgroundColor: "var(--bg)", color: "var(--ink)"}}>
      <div className={css.art}>
        <span data-ruler className={css.ruler} />

        <div className={`${css.lampAt} ${css.lampLight}`} style={lampVars()} aria-hidden>
          <div data-swing className={css.glow} />
        </div>

        <h1 aria-label={SITE.name}>
          <span className={`${css.word} ${css.back}`} style={wordVars(WORDS.adib)}>
            {WORDS.adib.letters.map(([l]) => (
              <span key={l}>{l}</span>
            ))}
          </span>{" "}
          <span className={`${css.word} ${css.front}`} style={wordVars(WORDS.hoque)}>
            {WORDS.hoque.letters.map(([l]) => (
              <span key={l}>{l}</span>
            ))}
          </span>
        </h1>

        {/* The letters' shadows, one layer each. */}
        <div aria-hidden>
          {(["adib", "hoque"] as const).map((id, w) => (
            <span key={id} className={`${css.word} ${css.shadow} ${w ? css.front : css.back}`} style={wordVars(WORDS[id])}>
              {WORDS[id].letters.map(([l], i) => (
                <span key={l} data-cast className={css.cast} style={restingShadow(LIT[w * letterCount + i])}>
                  {l}
                </span>
              ))}
            </span>
          ))}
          {prints.map(({id}, i) => (
            <span key={id} className={`${css.shade} ${layer[id].shade}`} style={boxVars(PRINTS[id])}>
              <span data-cast className={css.cast} style={restingShadow(LIT[LIT.length - prints.length + i])} />
            </span>
          ))}
        </div>

        {prints.map((p) => (
          <Link key={p.id} href={p.href} className={`${css.print} ${layer[p.id].print}`} style={boxVars(PRINTS[p.id])}>
            <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes={p.sizes} priority draggable={false} />
            <span className={css.tag}>
              <span className="tag" style={{fontSize: "inherit"}}>{p.label}</span>
            </span>
          </Link>
        ))}

        <div className={`${css.lampAt} ${css.lampDusk}`} style={lampVars()} aria-hidden>
          <div data-swing className={css.dusk} />
        </div>

        <Lamp root="[data-hero]" />
      </div>

      <div className={css.copyAt}>
        <div className={css.copy}>
          <p className={css.role}>{SITE.tagline}</p>
          <p className={css.lede}>{SITE.hero.lede}</p>
          <p className={css.actions}>
            <Link href={SITE.hero.primary.href} className="btn">
              {SITE.hero.primary.label}
            </Link>
            <Link href={SITE.hero.secondary.href} className="btn btn-paper">
              {SITE.hero.secondary.label}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
