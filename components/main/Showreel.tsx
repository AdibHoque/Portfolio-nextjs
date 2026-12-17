"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SITE} from "@/constants/site";
import {ads, type Ad} from "@/constants/films";

// The ads, as a screening room. A giant outlined word slides across behind
// the posters as the page scrolls; each poster drifts at its own depth and
// opens the video in a lightbox. Videos load only when someone presses play.

// Where each poster sits on the 12-column grid, and how far it drifts.
// On large screens: the two reels flank a column of the two films.
const layout: Record<string, {cell: string; drift: string}> = {
  "salon-ad": {cell: "lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start lg:mt-10", drift: "0.35"},
  "cinder-grill": {cell: "lg:col-span-6 lg:col-start-4 lg:row-start-1", drift: "0.1"},
  "restaurant-bakery": {cell: "lg:col-span-6 lg:col-start-4 lg:row-start-2", drift: "0.1"},
  "restaurant-menu-ad": {cell: "lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1 lg:self-end lg:mb-10", drift: "0.45"},
};

export default function Showreel() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<Ad | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        {xPercent: (i) => (i ? -30 : 5)},
        {
          xPercent: (i) => (i ? 5 : -30),
          ease: "none",
          scrollTrigger: {trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5},
        }
      );
    });
    return () => mm.revert();
  }, []);

  // Open once the dialog's contents exist, so focus lands on Close.
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const play = (ad: Ad) => setOpen(ad);
  const close = () => dialog.current?.close();

  return (
    <section
      ref={root}
      id="films"
      aria-labelledby="films-title"
      className="relative overflow-x-clip py-28 sm:py-40"
    >
      {/* Two giant outlined words that slide past each other. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 -z-10 select-none space-y-2">
        <p data-word className="display outline-text whitespace-nowrap text-[26vw] leading-[0.8]">
          Showreel Showreel
        </p>
        <p data-word className="display whitespace-nowrap text-[26vw] leading-[0.8] text-[rgba(139,147,255,0.06)]">
          Ads that sell
        </p>
      </div>

      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="films-title" data-split className="display text-[clamp(3.5rem,11vw,10rem)] lg:col-span-7">
            {SITE.films.title}
          </h2>
          <p data-reveal className="max-w-[44ch] text-[17px] leading-relaxed text-dim lg:col-span-5">
            {SITE.films.intro}
          </p>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {ads.map((ad) => {
            const l = layout[ad.id] ?? {cell: "lg:col-span-6", drift: "0.2"};
            const tall = ad.aspect === "9:16";
            return (
              <li key={ad.id} className={`${tall ? "col-span-1" : "col-span-2"} ${l.cell}`}>
                <div data-parallax={l.drift}>
                  <button
                    type="button"
                    onClick={() => play(ad)}
                    data-cursor="Play"
                    aria-label={`Play ${ad.title}, ${ad.businessType.toLowerCase()} ad, ${ad.duration}`}
                    className="group relative block w-full overflow-hidden rounded-2xl text-left"
                  >
                    <span className="foil-border block overflow-hidden rounded-2xl">
                      <Image
                        src={ad.poster}
                        alt={ad.posterAlt}
                        width={tall ? 1080 : 1920}
                        height={tall ? 1920 : 1080}
                        sizes={tall ? "(min-width: 1024px) 22vw, 50vw" : "(min-width: 1024px) 46vw, 100vw"}
                        className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
                      />
                    </span>
                    {/* Shade and play mark. */}
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-2xl bg-[linear-gradient(to_top,rgba(5,7,14,0.85),transparent_45%)]"
                    />
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-void transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20"
                      style={{background: "var(--foil)", backgroundSize: "200% 100%", animation: "foil-shift 6s linear infinite"}}
                    >
                      <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor">
                        <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                      </svg>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <span className="min-w-0">
                        <span className="title line-clamp-2 block text-[1.1rem] text-text sm:text-[1.45rem]">{ad.title}</span>
                        <span className="mt-1 block text-[13px] text-dim">{ad.businessType}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[rgba(5,7,14,0.6)] px-2.5 py-1 text-[12px] font-bold text-text backdrop-blur">
                        {ad.duration}
                      </span>
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <p data-reveal className="lead mt-24 max-w-[34ch] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.3] text-text lg:ml-[25%]">
          {SITE.films.more}
        </p>
      </div>

      {/* The lightbox. A native dialog: focus moves in, Escape closes it,
          and focus returns to the poster that opened it. */}
      <dialog
        ref={dialog}
        aria-labelledby="reel-title"
        onClose={() => {
          video.current?.pause();
          setOpen(null);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="m-auto max-h-[92vh] w-[min(94vw,1100px)] overflow-visible bg-transparent p-0 text-text backdrop:bg-[rgba(5,7,14,0.88)] backdrop:backdrop-blur-md"
      >
        {open && (
          <div className="flex flex-col items-center gap-4">
            <div className="flex w-full items-center justify-between gap-4">
              <p id="reel-title" className="title text-[1.4rem]">
                {open.title}
                <span className="ml-3 text-[15px] font-normal text-dim">{open.businessType}</span>
              </p>
              <button type="button" onClick={close} className="btn-glass px-5 py-2.5">
                Close
              </button>
            </div>
            <div
              className="foil-border overflow-hidden rounded-2xl bg-void"
              style={
                open.aspect === "9:16"
                  ? {aspectRatio: "9 / 16", height: "min(78vh, calc(94vw * 16 / 9))"}
                  : {aspectRatio: "16 / 9", width: "min(100%, calc(78vh * 16 / 9))"}
              }
            >
              <video
                ref={video}
                key={open.id}
                src={open.videoSrc}
                poster={open.poster}
                controls
                autoPlay
                playsInline
                className="h-full w-full"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
