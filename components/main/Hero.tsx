"use client";

import Image from "next/image";
import Link from "next/link";
import {useEffect, useRef} from "react";
import gsap from "gsap";
import {ScrambleTextPlugin} from "gsap/ScrambleTextPlugin";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import HoloCanvas from "@/components/fx/HoloCanvas";
import Magnetic from "@/components/fx/Magnetic";
import {SITE} from "@/constants/site";

// The opening scene. A live holographic field, the name set in Anybody with
// its width axis bending toward the pointer, the three roles scrambling in
// turn, and real work floating in depth. Everything enters after the intro
// curtain lifts, and flies apart as the visitor scrolls on.

const FIRST = "Adib";
const LAST = "Hoque";

// Floating work. `depth` scales pointer and scroll parallax.
const cards = [
  {
    id: "app",
    depth: 0.6,
    className:
      "right-[-10%] top-[13%] w-[64vw] -rotate-[6deg] sm:right-[3%] sm:w-[44vw] lg:top-[14%] lg:w-[31vw]",
  },
  {
    id: "reel",
    depth: 1.2,
    className:
      "right-[44%] top-[27%] w-[25vw] rotate-[8deg] sm:right-[40%] sm:w-[16vw] lg:right-[31%] lg:top-[38%] lg:w-[11vw]",
  },
  {
    id: "pin",
    depth: 0.9,
    className: "hidden lg:block right-[45%] top-[11%] w-[10vw] -rotate-[10deg]",
  },
  {
    id: "wide",
    depth: 1.5,
    className: "hidden lg:block right-[2%] top-[49%] w-[19vw] rotate-[5deg]",
  },
  {
    id: "reel2",
    depth: 0.4,
    className: "hidden xl:block right-[25%] top-[6%] w-[7.5vw] rotate-[13deg]",
  },
] as const;

function CardFace({id}: {id: (typeof cards)[number]["id"]}) {
  if (id === "app" || id === "wide") {
    const src = id === "app" ? "/ProjectImages/CognitionIreland.webp" : "/ProjectImages/MarvelWatchCodex.png";
    return (
      <div className="foil-border overflow-hidden rounded-xl bg-night shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-night-2 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-iris" />
          <span className="h-2 w-2 rounded-full bg-lime" />
          <span className="h-2 w-2 rounded-full bg-mint" />
          <span className="ml-2 h-3 flex-1 rounded-full bg-[rgba(255,255,255,0.06)]" />
        </div>
        <Image
          src={src}
          alt=""
          width={1660}
          height={946}
          sizes="(min-width: 1024px) 31vw, 64vw"
          priority={id === "app"}
          className="h-auto w-full"
        />
      </div>
    );
  }
  if (id === "reel" || id === "reel2") {
    const src = id === "reel" ? "/work/ads/salon-ad.webp" : "/work/ads/restaurant-menu-ad.webp";
    return (
      <div className="foil-border relative overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        <Image src={src} alt="" width={1080} height={1920} sizes="16vw" className="h-auto w-full" />
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[rgba(5,7,14,0.6)] px-2 py-0.5 text-[10px] font-bold text-text backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-iris [animation:rec_1.2s_infinite]" />
          REC
        </span>
      </div>
    );
  }
  // A pin, drawn rather than photographed.
  return (
    <div
      className="foil-border flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-xl p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
      style={{background: "linear-gradient(160deg, #8b93ff, #5aa9ff 55%, #4fe0f0)"}}
    >
      <span className="font-serif text-[0.7vw] italic text-void">Velvet &amp; Vanity</span>
      <span className="title text-[1.05vw] leading-[1] text-void">Cozy winter beauty gifts</span>
      <span className="self-start rounded-full bg-void px-2 py-1 text-[0.6vw] font-bold text-text">Read the guide</span>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const role = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const letters = gsap.utils.toArray<HTMLElement>("[data-l]", el);
    const ins = gsap.utils.toArray<HTMLElement>("[data-in]", el);
    const floats = gsap.utils.toArray<HTMLElement>("[data-card]", el);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      gsap.set([...letters, ...ins, ...floats], {opacity: 1});
      return;
    }

    const ctx = gsap.context(() => {
      // Entrance, after the intro curtain if it's playing.
      const play = () => {
        const tl = gsap.timeline();
        tl.fromTo(
          letters,
          {yPercent: 115, opacity: 0, "--wdth": 50},
          {yPercent: 0, opacity: 1, "--wdth": 150, duration: 1.7, ease: "expo.out", stagger: 0.055}
        )
          .fromTo(
            floats,
            {opacity: 0, scale: 0.55, y: 160, rotate: (i) => (i % 2 ? 25 : -25)},
            {opacity: 1, scale: 1, y: 0, rotate: 0, duration: 1.8, ease: "expo.out", stagger: 0.09},
            0.15
          )
          .fromTo(
            ins,
            {opacity: 0, y: 30},
            {opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08},
            0.55
          );
      };
      if (html.classList.contains("intro")) window.addEventListener("intro:done", play, {once: true});
      else play();

      // Scroll out: the cards scatter at their own depths and the name
      // spreads and dims.
      const out = gsap.timeline({
        scrollTrigger: {trigger: el, start: "top top", end: "bottom top", scrub: 0.6},
      });
      floats.forEach((f) => {
        const depth = parseFloat(f.dataset.depth ?? "1");
        out.to(f, {yPercent: -120 * depth, rotate: 12 * depth, ease: "none"}, 0);
      });
      out.to("[data-name]", {yPercent: 25, letterSpacing: "0.04em", opacity: 0.25, ease: "none"}, 0);
    }, el);

    // The roles take turns, scrambling from one to the next.
    let i = 0;
    const roles = SITE.roles;
    const cycle = window.setInterval(() => {
      i = (i + 1) % roles.length;
      gsap.to(role.current, {
        duration: 1.1,
        scrambleText: {text: roles[i], chars: "✦◇○◆ABCDEFGHIKLMNOPRSTUVXYZ", speed: 0.5},
      });
    }, 2800);

    // The name's width follows the pointer: letters near it narrow and
    // lighten, like glass bending over the type.
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const setters = letters.map((l) => ({
      w: gsap.quickTo(l, "--wdth", {duration: 0.7, ease: "power3"}),
      g: gsap.quickTo(l, "--wght", {duration: 0.7, ease: "power3"}),
    }));
    // Floating cards follow the pointer at their depth.
    const drift = floats.map((f) => {
      const depth = parseFloat(f.dataset.depth ?? "1");
      return {
        depth,
        x: gsap.quickTo(f, "x", {duration: 1.2, ease: "power3"}),
        y: gsap.quickTo(f, "y", {duration: 1.2, ease: "power3"}),
      };
    });
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      drift.forEach((d) => {
        d.x(nx * -60 * d.depth);
        d.y(ny * -40 * d.depth);
      });
      letters.forEach((l, k) => {
        const r = l.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.exp(-(dx * dx + dy * dy) / (2 * 190 * 190));
        setters[k].w(150 - 95 * near);
        setters[k].g(800 - 450 * near);
      });
    };
    const onLeave = () => setters.forEach((s) => (s.w(150), s.g(800)));
    if (fine) {
      window.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }

    return () => {
      ctx.revert();
      window.clearInterval(cycle);
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      data-own-motion
      aria-labelledby="hero-title"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <HoloCanvas className="absolute inset-0 -z-20" />
      {/* Darken where the type sits and melt into the page below. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to top, var(--void) 0%, rgba(5,7,14,0.75) 22%, transparent 55%), radial-gradient(70% 60% at 10% 85%, rgba(5,7,14,0.8), transparent 70%)",
        }}
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {cards.map((c) => (
          <div
            key={c.id}
            data-card
            data-depth={c.depth}
            className={`absolute ${c.className}`}
          >
            <div className={c.depth > 1 ? "float-b" : c.depth > 0.5 ? "float-a" : "float-c"}>
              <CardFace id={c.id} />
            </div>
          </div>
        ))}
      </div>

      {/* Wider than .shell: the name scales with the screen, edge to edge. */}
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1800px] flex-col justify-end px-5 pb-8 pt-28 sm:px-8 sm:pb-10 lg:px-12">
        <div data-in className="glass mb-6 inline-flex w-fit items-center gap-3 rounded-full py-2 pl-3 pr-5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-iris opacity-60" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-iris" />
          </span>
          <span
            ref={role}
            aria-hidden
            className="min-w-[11ch] text-sm font-bold sm:text-base"
            style={{fontVariationSettings: '"wdth" 120'}}
          >
            {SITE.roles[0]}
          </span>
          <span className="sr-only">{SITE.jobTitle}</span>
        </div>

        <h1
          id="hero-title"
          data-name
          aria-label={SITE.name}
          className="display whitespace-nowrap text-[17vw] lg:text-[14.6vw]"
        >
          <span aria-hidden className="block overflow-hidden pb-[0.04em]">
            {FIRST.split("").map((ch, k) => (
              <span key={k} data-l className="inline-block">
                {ch}
              </span>
            ))}
          </span>
          {/* A real space, so text-only readers (crawlers, AI scrapers) get
              "Adib Hoque" and not "AdibHoque". */}{" "}
          <span aria-hidden className="block overflow-hidden pb-[0.06em] pl-[4vw] lg:pl-[10vw]">
            {LAST.split("").map((ch, k) => (
              <span
                key={k}
                data-l
                className="foil-text inline-block"
                style={{animationDelay: `${-k * 0.6}s`}}
              >
                {ch}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <p data-in className="lead max-w-[30ch] text-[1.45rem] leading-[1.35] text-text sm:text-[1.75rem] lg:col-span-6">
            {SITE.hero.lede}
          </p>
          <div data-in className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Magnetic>
              <Link href={SITE.hero.primary.href} className="btn-foil">
                {SITE.hero.primary.label}
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href={SITE.hero.secondary.href} className="btn-glass">
                {SITE.hero.secondary.label}
              </Link>
            </Magnetic>
          </div>
        </div>

        <div data-in className="mt-10 flex items-center justify-between border-t border-line pt-5 text-sm text-dim">
          <span className="flex items-center gap-3">
            <span aria-hidden className="relative h-8 w-[1px] overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-3 bg-text [animation:scroll-cue_1.8s_ease-in-out_infinite]" />
            </span>
            Scroll to explore
          </span>
          <span className="hidden sm:block">{SITE.roles.join(", ")}</span>
        </div>
      </div>
    </section>
  );
}
