"use client";

import {useEffect, useRef} from "react";
import {usePathname} from "next/navigation";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";

// One engine for the scroll choreography on every page, driven by data
// attributes so sections stay server components:
//   data-split         heading words rise out of masked lines
//   data-reveal        element rises and fades in (data-delay in seconds)
//   data-parallax="n"  element drifts against the scroll by factor n
//   data-scrub-words   words light up one by one as the block scrolls past
//   data-skew          marquee rows lean with scroll speed
// Sections with their own choreography (hero, process, work) mark their
// root with data-own-motion and are skipped here.
export default function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const html = document.documentElement;
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const own = (el: Element) => el.closest("[data-own-motion]") !== null;

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        // Reading progress, a foil hairline across the top.
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        });

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
            if (own(el)) return;
            const split = SplitText.create(el, {type: "lines,words", mask: "lines"});
            gsap.set(el, {opacity: 1});
            gsap.from(split.words, {
              yPercent: 120,
              rotate: 4,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.035,
              scrollTrigger: {trigger: el, start: "top 88%", once: true},
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
            if (own(el)) return;
            gsap.fromTo(
              el,
              {opacity: 0, y: 60, filter: "blur(8px)"},
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "expo.out",
                delay: parseFloat(el.dataset.delay ?? "0"),
                scrollTrigger: {trigger: el, start: "top 92%", once: true},
                clearProps: "filter",
              }
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            const s = parseFloat(el.dataset.parallax || "0.2");
            gsap.fromTo(
              el,
              {yPercent: s * 60},
              {
                yPercent: -s * 60,
                ease: "none",
                scrollTrigger: {trigger: el, start: "top bottom", end: "bottom top", scrub: true},
              }
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
            // No ARIA from SplitText here: its default puts aria-label on
            // the element, which a plain <p> may not carry. The words stay
            // ordinary text, so they read as one sentence anyway.
            const split = SplitText.create(el, {type: "words", aria: "none"});
            gsap.fromTo(
              split.words,
              {opacity: 0.14},
              {
                opacity: 1,
                stagger: 0.1,
                ease: "none",
                scrollTrigger: {trigger: el, start: "top 80%", end: "bottom 50%", scrub: true},
              }
            );
          });

          const skewed = gsap.utils.toArray<HTMLElement>("[data-skew]");
          if (skewed.length) {
            const setters = skewed.map((el) =>
              gsap.quickTo(el, "skewX", {duration: 0.6, ease: "power3"})
            );
            ScrollTrigger.create({
              onUpdate: (self) => {
                const v = gsap.utils.clamp(-14, 14, self.getVelocity() / -260);
                setters.forEach((set) => set(v));
              },
            });
          }
        });
      });

      html.classList.add("motion-ready");
      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) document.fonts.ready.then(run);
    else run();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[85] h-[2px] w-full origin-left"
      style={{background: "var(--foil)", transform: "scaleX(0)"}}
    />
  );
}
