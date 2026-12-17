import {SITE} from "@/constants/site";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-blush">
      <div className="shell grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
        <h2 id="about-title" className="title text-[clamp(2.75rem,7vw,5.25rem)] lg:col-span-4">
          {SITE.about.title}
        </h2>

        <div className="lg:col-span-8">
          <div className="max-w-[60ch] space-y-6 font-serif text-[1.25rem] leading-[1.7]">
            {SITE.about.note.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-14 grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
            {SITE.about.toolkit.map((g) => (
              <div key={g.label}>
                <dt className="text-[15px] font-semibold">{g.label}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {g.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
