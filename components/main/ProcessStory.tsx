"use client";

import Image from "next/image";
import {useEffect, useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SITE} from "@/constants/site";
import {featured} from "@/constants/projects";

// How a product gets made, told as the visitor scrolls: the brief types
// itself out, the steps light up in turn, and the browser goes from an
// empty page to a wireframe to the finished site, then goes live.
// On large screens the scene holds still (sticky) while the scroll drives
// it; on phones it plays once when it comes into view. The server-rendered
// state is the finished one, so it reads fine without any motion.

const host = new URL(featured.link).host.replace(/^www\./, "");

export default function ProcessStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const prompt = SITE.process.prompt;
    const typed = q("[data-typed]")[0] as HTMLElement;
    const steps = q("[data-step]");
    const bars = q("[data-bar]");
    const blocks = q("[data-block]");

    const build = (tl: gsap.core.Timeline) => {
      const t = {n: 0};
      gsap.set(steps, {opacity: 0.32});
      gsap.set(bars, {scaleY: 0});
      // Brief: the prompt types itself out.
      tl.to(steps[0], {opacity: 1, duration: 0.15}, 0)
        .fromTo(bars[0], {scaleY: 0}, {scaleY: 1, duration: 1, ease: "none"}, 0)
        .fromTo(
          t,
          {n: 0},
          {
            n: prompt.length,
            duration: 0.9,
            ease: "none",
            onUpdate: () => {
              typed.textContent = prompt.slice(0, Math.round(t.n));
            },
          },
          0
        )
        .fromTo(q("[data-caret]"), {opacity: 1}, {opacity: 0, duration: 0.05}, 0.95)
        // Direct: the agent lays the page out.
        .to(steps[0], {opacity: 0.32, duration: 0.15}, 1)
        .to(steps[1], {opacity: 1, duration: 0.15}, 1)
        .fromTo(bars[1], {scaleY: 0}, {scaleY: 1, duration: 1, ease: "none"}, 1)
        .fromTo(q("[data-empty]"), {opacity: 1}, {opacity: 0, duration: 0.15}, 1)
        .fromTo(
          blocks,
          {scaleX: 0, opacity: 0},
          {scaleX: 1, opacity: 1, duration: 0.35, stagger: 0.06, ease: "power3.out"},
          1.05
        )
        // Review: the real site arrives and notes get pinned to it.
        .to(steps[1], {opacity: 0.32, duration: 0.15}, 2)
        .to(steps[2], {opacity: 1, duration: 0.15}, 2)
        .fromTo(bars[2], {scaleY: 0}, {scaleY: 1, duration: 1, ease: "none"}, 2)
        .fromTo(
          q("[data-shot]"),
          {clipPath: "inset(0% 0% 100% 0%)"},
          {clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.inOut"},
          2
        )
        .fromTo(
          q("[data-note]"),
          {opacity: 0, scale: 0.6, y: 12},
          {opacity: 1, scale: 1, y: 0, duration: 0.25, stagger: 0.2, ease: "back.out(2)"},
          2.4
        )
        // Launch: notes resolved, the address changes, it goes live.
        .to(steps[2], {opacity: 0.32, duration: 0.15}, 3)
        .to(steps[3], {opacity: 1, duration: 0.15}, 3)
        .fromTo(bars[3], {scaleY: 0}, {scaleY: 1, duration: 1, ease: "none"}, 3)
        .to(q("[data-note]"), {opacity: 0, scale: 0.8, duration: 0.2, stagger: 0.05}, 3)
        .fromTo(q("[data-local]"), {opacity: 1}, {opacity: 0, duration: 0.15}, 3.2)
        .fromTo(q("[data-host]"), {opacity: 0}, {opacity: 1, duration: 0.15}, 3.3)
        .fromTo(
          q("[data-live]"),
          {opacity: 0, scale: 0.3},
          {opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.5)"},
          3.4
        )
        .fromTo(
          q("[data-glow]"),
          {opacity: 0},
          {opacity: 1, duration: 0.4},
          3.4
        );
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: {ease: "power2.out"},
        scrollTrigger: {trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8},
      });
      build(tl);
      tl.to({}, {duration: 0.4});
    });
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: {ease: "power2.out"},
        scrollTrigger: {trigger: q("[data-brief]")[0], start: "top 70%", once: true},
      });
      build(tl);
    });

    return () => {
      mm.revert();
      typed.textContent = prompt;
    };
  }, []);

  return (
    <section
      ref={root}
      id="process"
      data-own-motion
      aria-labelledby="process-title"
      className="relative overflow-x-clip lg:moving:h-[340vh]"
    >
      <div className="lg:moving:sticky lg:moving:top-0 lg:moving:flex lg:moving:h-screen lg:moving:items-center">
        <div className="shell py-24 lg:moving:py-0 lg:moving:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="process-title" className="display text-[clamp(2.5rem,7vw,7rem)] lg:text-[4.6vw]">
              {SITE.process.title}
            </h2>
            <p className="lead max-w-[44ch] pb-2 text-[1.3rem] leading-[1.4] text-dim">
              {SITE.process.intro}
            </p>
          </div>

          {/* Brief, browser, steps on phones; brief and steps beside the
              browser on large screens. */}
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:mt-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            <div className="lg:col-span-5 lg:row-start-1">
              {/* The brief. Screen readers get the whole prompt at once. */}
              <div data-brief className="foil-border glass rounded-2xl p-5">
                <p className="label">The brief</p>
                <p className="mt-2 min-h-[4.5em] font-serif text-[1.15rem] leading-[1.5] text-text">
                  <span className="sr-only">{SITE.process.prompt}</span>
                  <span aria-hidden data-typed>
                    {SITE.process.prompt}
                  </span>
                  <span
                    aria-hidden
                    data-caret
                    className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-cyan opacity-0"
                    style={{animation: "blink 1s steps(1) infinite"}}
                  />
                </p>
              </div>
            </div>

            {/* The browser: decoration that mirrors the steps. */}
            <div aria-hidden data-browser className="relative lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
              <div
                data-glow
                className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] opacity-100 blur-3xl"
                style={{background: "radial-gradient(60% 60% at 50% 50%, rgba(166,245,200,0.28), rgba(125,227,244,0.18) 45%, transparent 75%)"}}
              />
              <div className="foil-border overflow-hidden rounded-2xl bg-night shadow-[0_60px_120px_-40px_rgba(0,0,0,0.95)]">
                <div className="flex items-center gap-3 border-b border-line bg-night-2 px-4 py-3">
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-pink" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                    <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                  </span>
                  <span className="relative flex h-7 flex-1 items-center rounded-full bg-[rgba(255,255,255,0.06)] px-4 text-[13px] text-dim">
                    <span data-local className="absolute opacity-0">localhost:3000</span>
                    <span data-host>{host}</span>
                  </span>
                  <span
                    data-live
                    className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-[12px] font-bold text-void"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-void" style={{animation: "rec 1.4s steps(1) infinite"}} />
                    Live
                  </span>
                </div>

                <div className="relative" style={{aspectRatio: `${featured.imageWidth} / ${featured.imageHeight}`}}>
                  {/* An empty page waiting for a brief. */}
                  <div data-empty className="absolute inset-0 flex items-center justify-center opacity-0">
                    <span className="text-[15px] text-faint">Waiting for a brief</span>
                  </div>

                  {/* The agent's first pass: a wireframe. */}
                  <div className="absolute inset-0 grid grid-rows-[auto_1fr_auto] gap-[4%] p-[4%]">
                    <div className="flex items-center justify-between">
                      <span data-block className="h-3 w-[16%] origin-left rounded-full bg-[rgba(255,255,255,0.14)]" />
                      <span className="flex w-[34%] justify-end gap-[8%]">
                        {[0, 1, 2].map((k) => (
                          <span key={k} data-block className="h-2 w-[22%] origin-left rounded-full bg-[rgba(255,255,255,0.1)]" />
                        ))}
                      </span>
                    </div>
                    <div className="grid grid-cols-[1.1fr_1fr] items-center gap-[5%]">
                      <div className="space-y-[6%]">
                        <span data-block className="block h-6 w-[92%] origin-left rounded-md bg-[rgba(255,139,209,0.3)]" />
                        <span data-block className="block h-6 w-[70%] origin-left rounded-md bg-[rgba(255,139,209,0.3)]" />
                        <span data-block className="block h-2.5 w-[80%] origin-left rounded-full bg-[rgba(255,255,255,0.1)]" />
                        <span data-block className="block h-2.5 w-[64%] origin-left rounded-full bg-[rgba(255,255,255,0.1)]" />
                        <span className="flex gap-3 pt-2">
                          <span data-block className="h-8 w-[30%] origin-left rounded-full bg-[rgba(125,227,244,0.4)]" />
                          <span data-block className="h-8 w-[26%] origin-left rounded-full border border-line-strong" />
                        </span>
                      </div>
                      <span data-block className="block aspect-[4/3] origin-left rounded-xl bg-[rgba(169,155,255,0.22)]" />
                    </div>
                    <div className="grid grid-cols-3 gap-[3%]">
                      {[0, 1, 2].map((k) => (
                        <span key={k} data-block className="block h-12 origin-left rounded-lg bg-[rgba(255,255,255,0.07)]" />
                      ))}
                    </div>
                  </div>

                  {/* The finished site. */}
                  <div data-shot className="absolute inset-0">
                    <Image
                      src={featured.image}
                      alt=""
                      width={featured.imageWidth}
                      height={featured.imageHeight}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      className="h-full w-full"
                    />
                  </div>

                  {/* Review notes, pinned where they apply. */}
                  <span
                    data-note
                    className="absolute left-[6%] top-[22%] rounded-full bg-pink px-3 py-1.5 text-[12px] font-bold text-void opacity-0 shadow-lg"
                  >
                    Make the headline bigger
                  </span>
                  <span
                    data-note
                    className="absolute bottom-[14%] right-[8%] rounded-full bg-gold px-3 py-1.5 text-[12px] font-bold text-void opacity-0 shadow-lg"
                  >
                    Show the seasonal offer
                  </span>
                  <span
                    data-note
                    className="absolute right-[30%] top-[8%] rounded-full bg-cyan px-3 py-1.5 text-[12px] font-bold text-void opacity-0 shadow-lg"
                  >
                    Check it on a phone
                  </span>
                </div>
              </div>
            </div>

            <ol className="space-y-0.5 lg:col-span-5 lg:row-start-2">
              {SITE.process.steps.map((s, i) => (
                <li key={s.name} data-step className="relative grid grid-cols-[3rem_1fr] gap-3 py-2.5 pl-4">
                  <span aria-hidden className="absolute bottom-2 left-0 top-2 w-[2px] overflow-hidden rounded-full bg-line">
                    <span data-bar className="block h-full w-full origin-top" style={{background: "var(--foil)"}} />
                  </span>
                  <span className="title pt-1 text-[1.05rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="title block text-[1.5rem]">{s.name}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-dim">{s.line}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
