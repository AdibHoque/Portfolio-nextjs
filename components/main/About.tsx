import {SITE} from "@/constants/site";

// One statement, set large, lighting up word by word as it scrolls past.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 sm:py-40">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id="about-title" className="title text-[1.6rem]">
            {SITE.about.title}
          </h2>
          <div aria-hidden className="mt-4 h-[2px] w-24 rounded-full" style={{background: "var(--foil)"}} />
        </div>
        <p
          data-scrub-words
          className="font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.18] tracking-[-0.01em] text-text lg:col-span-9"
          style={{fontVariationSettings: '"opsz" 72'}}
        >
          {SITE.about.statement}
        </p>
      </div>
    </section>
  );
}
