"use client";

import Image from "next/image";
import {useEffect, useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Holo from "@/components/fx/Holo";
import Magnetic from "@/components/fx/Magnetic";
import {SITE} from "@/constants/site";
import {archive, built} from "@/constants/projects";

// The work, as a gallery that slides sideways while the page scrolls down.
// On large screens the section holds still (sticky) and its height is set to
// the track's overflow, so the vertical scroll maps one-to-one onto the
// horizontal travel. On phones, and for reduced motion, it's a plain column.

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const row = track.current;
    if (!el || !row) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Measured to the last panel, not scrollWidth: the ghost titles
      // overhang their panels and would stretch the travel.
      const distance = () => {
        const last = row.lastElementChild as HTMLElement;
        const end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(row).paddingRight);
        return Math.max(0, end - window.innerWidth);
      };
      const size = () => {
        el.style.height = `${distance() + window.innerHeight}px`;
      };
      size();
      ScrollTrigger.addEventListener("refreshInit", size);

      const slide = gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      // Inside each panel the screenshot drifts against the travel and the
      // ghost title drifts with it, so the panels feel deep.
      gsap.utils.toArray<HTMLElement>("[data-panel]", el).forEach((panel) => {
        const shot = panel.querySelector("[data-drift]");
        const ghost = panel.querySelector("[data-ghost]");
        const opts = {
          trigger: panel,
          containerAnimation: slide,
          start: "left right",
          end: "right left",
          scrub: true,
        };
        if (shot) gsap.fromTo(shot, {xPercent: 6, rotate: 2}, {xPercent: -6, rotate: -2, ease: "none", scrollTrigger: opts});
        if (ghost) gsap.fromTo(ghost, {xPercent: 25}, {xPercent: -40, ease: "none", scrollTrigger: {...opts}});
      });

      // A foil line under the heading tracks progress through the gallery.
      gsap.fromTo(
        "[data-work-progress]",
        {scaleX: 0},
        {scaleX: 1, ease: "none", scrollTrigger: {trigger: el, start: "top top", end: "bottom bottom", scrub: true}}
      );

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        el.style.height = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="work" data-own-motion aria-labelledby="work-title" className="relative">
      <div className="lg:moving:sticky lg:moving:top-0 lg:moving:flex lg:moving:h-screen lg:moving:flex-col lg:moving:justify-center lg:moving:overflow-hidden">
        <div
          ref={track}
          className="relative flex flex-col gap-24 py-24 lg:moving:w-max lg:moving:flex-row lg:moving:items-center lg:moving:gap-[6vw] lg:moving:py-0 lg:moving:pl-[max(3rem,calc((100vw-1320px)/2+3rem))] lg:moving:pr-[10vw]"
        >
          {/* Opening panel. */}
          <div className="shell lg:moving:w-[50vw] lg:moving:max-w-none lg:moving:px-0">
            <h2 id="work-title" className="display text-[clamp(2.5rem,11vw,10rem)] lg:moving:text-[6.4vw]">
              Selected{" "}
              <br />
              <span className="foil-text">work</span>
            </h2>
            <p className="lead mt-8 max-w-[28ch] text-[1.45rem] leading-[1.4] text-dim">{SITE.work.intro}</p>
            <div className="mt-10 hidden items-center gap-4 text-sm text-dim lg:moving:flex">
              <span aria-hidden className="relative h-[2px] w-40 overflow-hidden rounded-full bg-line">
                <span data-work-progress className="absolute inset-0 origin-left" style={{background: "var(--foil)"}} />
              </span>
              Keep scrolling
            </div>
          </div>

          {built.map((p, i) => (
            <article
              key={p.title}
              data-panel
              aria-labelledby={`work-${i}`}
              className="shell relative lg:moving:w-[min(82vw,1180px)] lg:moving:max-w-none lg:moving:px-0"
            >
              {/* A huge outlined title behind the panel. */}
              <p
                aria-hidden
                data-ghost
                className="display outline-text pointer-events-none absolute -top-[0.55em] left-0 hidden whitespace-nowrap text-[11vw] lg:moving:block"
              >
                {p.title}
              </p>

              <div className="relative grid gap-8 lg:grid-cols-[1.65fr_1fr] lg:items-end lg:gap-12">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener"
                  data-cursor="Visit"
                  tabIndex={-1}
                  aria-hidden
                  className="block"
                >
                  <div data-drift>
                    <Holo max={6} className="foil-border overflow-hidden rounded-2xl bg-night shadow-[0_60px_120px_-40px_rgba(0,0,0,0.95)]">
                      <div className="flex items-center gap-1.5 border-b border-line bg-night-2 px-4 py-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-iris" />
                        <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                        <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                        <span className="ml-3 truncate text-[12px] text-faint">
                          {new URL(p.link).host.replace(/^www\./, "")}
                        </span>
                      </div>
                      <Image
                        src={p.image}
                        // The link around it is hidden from assistive tech (the
                        // title beside it is the real link), so this alt is
                        // for image search.
                        alt={`Screenshot of ${p.title}, ${p.kind.toLowerCase()} built with ${p.builtWith.join(", ")}`}
                        width={p.imageWidth}
                        height={p.imageHeight}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        // The sideways travel can outrun lazy loading, so
                        // these load with the page (at low priority).
                        loading="eager"
                        className="h-auto w-full"
                      />
                    </Holo>
                  </div>
                </a>

                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-cyan">{p.kind}</p>
                  <h3 id={`work-${i}`} className="title mt-3 text-[clamp(2.25rem,4vw,3.5rem)]">
                    {p.title}
                  </h3>
                  <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-dim">{p.description}</p>

                  <dl className="mt-7 space-y-4 text-[14px]">
                    <div>
                      <dt className="label">Built with</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {p.builtWith.map((t) => (
                          <span key={t} className="rounded-full px-3 py-1 text-[13px] font-bold text-void" style={{background: "var(--foil)", backgroundSize: "200% 100%"}}>
                            {t}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="label">Runs on</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {p.technologies.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8">
                    <Magnetic>
                      <a href={p.link} target="_blank" rel="noopener" className="btn-glass">
                        Visit {p.title}
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* The archive: apps written by hand, before AI. */}
          <aside
            data-panel
            aria-labelledby="archive-title"
            className="shell lg:moving:w-[44vw] lg:moving:max-w-none lg:moving:px-0"
          >
            <div className="glass rounded-[28px] p-7 sm:p-9">
              <h3 id="archive-title" className="title text-[clamp(2rem,3.4vw,3rem)]">
                {SITE.work.archiveTitle}
              </h3>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-dim">{SITE.work.archiveIntro}</p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {archive.map((a) => (
                  <li key={a.title} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                    <span>
                      <a href={a.link} target="_blank" rel="noopener" className="link font-bold text-text">
                        {a.title}
                      </a>
                      <span className="mt-1 block text-[14px] text-dim">{a.description}</span>
                    </span>
                    <span className="text-[13px] text-faint">{a.technologies.slice(0, 3).join(", ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
