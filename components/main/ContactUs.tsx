"use client";

import {useRef, useState} from "react";
import emailjs from "@emailjs/browser";
import {SITE} from "@/constants/site";

type State = "idle" | "sending" | "sent" | "error";

export const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>("idle");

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

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-x-clip py-28 sm:py-40">
      {/* A low aurora behind the form. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(40% 45% at 80% 60%, rgba(125,227,244,0.14), transparent 70%), radial-gradient(35% 40% at 15% 80%, rgba(169,155,255,0.16), transparent 70%)",
        }}
      />
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <h2 id="contact-title" data-split className="display text-[clamp(2.25rem,8.4vw,8.5rem)] lg:col-span-12">
          {SITE.contact.title}
        </h2>
        <div className="lg:col-span-5">
          <p data-reveal className="lead mt-8 max-w-[30ch] text-[1.45rem] leading-[1.4] text-dim">
            {SITE.contact.line}
          </p>
          <p data-reveal className="mt-8 text-[15px] text-dim">
            Or email me directly:{" "}
            <a href={`mailto:${SITE.email}`} className="link font-bold text-text">
              {SITE.email}
            </a>
          </p>
        </div>

        <div data-reveal className="lg:col-span-7">
          <form ref={form} onSubmit={sendEmail} className="foil-border glass space-y-8 rounded-[28px] p-7 sm:p-10">
            <div>
              <label htmlFor="from_name" className="label block">
                Your name
              </label>
              <input
                id="from_name"
                name="from_name"
                type="text"
                required
                autoComplete="name"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="from_email" className="label block">
                Email
              </label>
              <input
                id="from_email"
                name="from_email"
                type="email"
                required
                autoComplete="email"
                className="field"
              />
            </div>

            <div>
              <label htmlFor="message" className="label block">
                What do you have in mind?
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="field resize-y"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={state === "sending"}
                className="btn-foil"
              >
                {state === "sending" ? "Sending…" : "Send message"}
              </button>

              <p role="status" aria-live="polite" className="text-[15px] text-dim">
                {state === "sent" && "Sent. I'll reply within a day."}
                {state === "error" && (
                  <>
                    That didn’t send. Email me instead:{" "}
                    <a href={`mailto:${SITE.email}`} className="link font-bold text-text">
                      {SITE.email}
                    </a>
                  </>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
