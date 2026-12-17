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
    <section id="contact" aria-labelledby="contact-title" className="on-blush">
      <div className="shell">
        <div className="grid gap-12 border-t border-line py-20 sm:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="contact-title" className="title text-[clamp(2.75rem,7vw,5.25rem)]">
              {SITE.contact.title}
            </h2>
            <p className="mt-6 max-w-[34ch] font-serif text-[1.25rem] leading-[1.6]">
              {SITE.contact.line}
            </p>
            <p className="mt-6 text-[15px] text-muted">
              Or email me directly:{" "}
              <a href={`mailto:${SITE.email}`} className="link text-ink">
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <form ref={form} onSubmit={sendEmail} className="space-y-7">
              <div>
                <label htmlFor="from_name" className="block text-sm font-semibold">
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
                <label htmlFor="from_email" className="block text-sm font-semibold">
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
                <label htmlFor="message" className="block text-sm font-semibold">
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
                  className="btn-wine"
                >
                  {state === "sending" ? "Sending…" : "Send message"}
                </button>

                <p role="status" aria-live="polite" className="text-[15px] text-muted">
                  {state === "sent" && "Sent. I'll reply within a day."}
                  {state === "error" && (
                    <>
                      That didn’t send. Email me instead:{" "}
                      <a href={`mailto:${SITE.email}`} className="link text-ink">
                        {SITE.email}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
