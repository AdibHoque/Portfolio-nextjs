"use client";

import {useEffect, useRef, useState} from "react";
import emailjs from "@emailjs/browser";
import css from "./Contact.module.css";
import Logo from "@/components/Logo";
import {SITE} from "@/constants/site";

type State = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");
  const sent = state === "sent";

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current || state === "sending") return;

    setState("sending");
    emailjs
      .sendForm(
        "Adib-Portfolio",
        "template_fke9x0s",
        form.current,
        "9MKherpptDhGZ-j_6"
      )
      .then(
        () => {
          setState("sent");
          form.current?.reset();
        },
        () => {
          // The visitor needs to know it failed and what to do instead.
          setState("error");
        }
      );
  };

  // The form is folded away once it is sent, so move focus to the message
  // that takes its place, and back to the first field for another one.
  const wasSent = useRef(false);
  useEffect(() => {
    if (sent) thanks.current?.focus({preventScroll: true});
    else if (wasSent.current) form.current?.querySelector("input")?.focus({preventScroll: true});
    wasSent.current = sent;
  }, [sent]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="room room-wall relative z-[9] overflow-x-clip py-24 sm:py-32"
    >
      <span aria-hidden className={css.stamp} />
      <div className="shell grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="contact-title" className="cut cut-xl !text-[clamp(3rem,6.7vw,6.25rem)]">
            {SITE.contact.title}
          </h2>
          <p className="lead mt-8 max-w-[34ch]">{SITE.contact.line}</p>
          <p className="mt-6">
            Or email me directly:{" "}
            <a href={`mailto:${SITE.email}`} className="link font-semibold">
              {SITE.email}
            </a>
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className={css.scene} data-sent={sent ? "" : undefined}>
            <span aria-hidden className={css.inside} />
            <span aria-hidden className={css.flap} />

            <div className={css.slot}>
              <form ref={form} onSubmit={sendEmail} className={css.letter} {...(sent ? ({inert: ""} as object) : {})}>
                <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="from_name" className="font-semibold">
                      Your name
                    </label>
                    <input id="from_name" name="from_name" type="text" required autoComplete="name" className="field" />
                  </div>
                  <div>
                    <label htmlFor="from_email" className="font-semibold">
                      Your email
                    </label>
                    <input id="from_email" name="from_email" type="email" required autoComplete="email" className="field" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="font-semibold">
                      What do you have in mind?
                    </label>
                    <textarea id="message" name="message" required rows={4} className="field resize-y" />
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button type="submit" disabled={state === "sending"} className="btn">
                    {state === "sending" ? "Sending…" : "Send message"}
                  </button>
                  <p role="status" aria-live="polite" className="text-[1.0625rem] leading-snug">
                    {state === "error" && (
                      <span className={css.failed}>
                        <b>That didn’t send.</b> Email me instead:{" "}
                        <a href={`mailto:${SITE.email}`} className="font-semibold underline underline-offset-[3px]">
                          {SITE.email}
                        </a>
                      </span>
                    )}
                  </p>
                </div>
              </form>
            </div>

            <span aria-hidden className={css.pocket} />
            <Logo size={64} className={css.seal} />

            <div ref={thanks} tabIndex={-1} role="status" aria-live="polite" className={`outline-none ${css.thanks}`}>
              {sent && (
                <>
                  <p className="cut cut-lg">It’s in the post</p>
                  <p className="lead">Your message was sent. I’ll reply within a day.</p>
                  <button type="button" onClick={() => setState("idle")} className="btn btn-paper btn-sm">
                    Write another
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
