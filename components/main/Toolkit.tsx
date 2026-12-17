import ToolSphere from "@/components/fx/ToolSphere";
import {SITE} from "@/constants/site";

// The tools, grouped by the job they do, beside a turning globe of the same
// names.
export default function Toolkit() {
  const all = SITE.toolkit.groups.flatMap((g) => g.items);

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="relative overflow-x-clip py-28 sm:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="toolkit-title" data-split className="display text-[clamp(2.75rem,6.2vw,6rem)]">
            {SITE.toolkit.title}
          </h2>
          <p data-reveal className="lead mt-8 max-w-[32ch] text-[1.45rem] leading-[1.4] text-dim">
            {SITE.toolkit.intro}
          </p>

          <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {SITE.toolkit.groups.map((g, i) => (
              <div key={g.label} data-reveal data-delay={String(i * 0.08)} className="border-t border-line pt-4">
                <dt className="title text-[1.35rem]">{g.label}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto w-full max-w-[560px] lg:col-span-6">
          <ToolSphere items={all} />
        </div>
      </div>
    </section>
  );
}
