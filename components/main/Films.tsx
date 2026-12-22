"use client";

import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import css from "./Films.module.css";
import {ads, type Ad} from "@/constants/films";
import {SITE} from "@/constants/site";

// The ads, on the wall of a dark room. Every poster keeps its real shape and
// plays in a full-window player; a video loads only when someone presses
// play.
export default function Films() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<Ad | null>(null);

  // Open once the player has its contents, so focus lands inside it.
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <section id="films" aria-labelledby="films-title" className={`room room-dark pb-28 sm:pb-36 ${css.room}`}>
      <div aria-hidden className={css.perf} />
      <div className="shell pt-20 sm:pt-28">
        <h2 id="films-title" className="cut cut-xl">
          {SITE.films.title}
        </h2>
        <p className="lead mt-6 max-w-[52ch] text-soft sm:mt-8">{SITE.films.intro}</p>

        <ul className={`mt-12 sm:mt-16 ${css.wall}`}>
          {ads.map((ad) => {
            const tall = ad.aspect === "9:16";
            const width = tall ? 1080 : 1920;
            const height = tall ? 1920 : 1080;
            return (
              <li key={ad.id} className={tall ? undefined : css.wide}>
                <button type="button" onClick={() => setOpen(ad)} className={css.film}>
                  <span className="sr-only">Play </span>
                  <span className={css.frame}>
                    <span aria-hidden className={css.spill}>
                      <Image src={ad.poster} alt="" width={width} height={height} sizes="96px" />
                    </span>
                    <span className={css.poster}>
                      <Image
                        src={ad.poster}
                        alt={ad.posterAlt}
                        width={width}
                        height={height}
                        sizes={tall ? "(min-width: 900px) 27vw, 46vw" : "(min-width: 900px) 38vw, 92vw"}
                      />
                    </span>
                    <span aria-hidden className={css.play}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5 2.5 21.5 12 5 21.5z" />
                      </svg>
                    </span>
                  </span>
                  <span className={css.caption}>
                    <b>{ad.title}</b>
                    <span>
                      {ad.businessType}, {ad.duration}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="lead mt-16 max-w-[44ch] sm:mt-20">
          {SITE.films.more}{" "}
          {SITE.socials.youtube && (
            <a href={SITE.socials.youtube} target="_blank" rel="me noopener" className="link font-semibold">
              Watch on YouTube
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </p>
      </div>

      {/* A native dialog: focus moves in, Escape closes it, and focus goes
          back to the poster that opened it. */}
      <dialog
        ref={dialog}
        aria-labelledby="player-title"
        onClose={() => {
          video.current?.pause();
          setOpen(null);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className={css.player}
      >
        {open && (
          <>
            <div className={css.head}>
              <p id="player-title" className="cut cut-sm">
                {open.title}
              </p>
              <button type="button" onClick={close} className="btn btn-sm">
                Close
              </button>
            </div>
            <div className={css.screen} data-tall={open.aspect === "9:16" ? "" : undefined}>
              <video ref={video} key={open.id} src={open.videoSrc} poster={open.poster} controls autoPlay playsInline />
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
