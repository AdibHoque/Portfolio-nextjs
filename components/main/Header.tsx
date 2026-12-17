"use client";

import Link from "next/link";
import {useEffect, useRef, useState} from "react";
import Magnetic from "@/components/fx/Magnetic";
import {SITE} from "@/constants/site";

// Absolute hash links so they work from the journal and legal pages too.
const links = [
  {label: "Work", href: "/#work"},
  {label: "Films", href: "/#films"},
  {label: "Picks", href: "/#picks"},
  {label: "Journal", href: "/journal"},
  {label: "About", href: "/#about"},
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Whether the panel was open on the previous render, so focus moves back to
  // the toggle only on a close, never on mount.
  const wasOpen = useRef(false);

  // Slides away while reading down, comes back on any scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Return focus after the panel has actually closed. Focusing in the same
  // tick as setOpen loses the race with the `hidden` attribute and focus
  // falls to <body>.
  useEffect(() => {
    if (wasOpen.current && !open) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        // No transform at rest: a transformed header would trap the fixed
        // mobile panel inside its own 80px box.
        hidden && !open ? "-translate-y-full" : ""
      }`}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label={`${SITE.name}, home`}
        >
          <span
            aria-hidden
            className="foil-border grid h-10 w-10 place-items-center rounded-full bg-night text-[13px] font-black"
            style={{fontVariationSettings: '"wdth" 150'}}
          >
            <span className="foil-text">AH</span>
          </span>
          <span
            className="hidden text-[15px] font-bold sm:block"
            style={{fontVariationSettings: '"wdth" 125'}}
          >
            {SITE.name}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className={`hidden rounded-full px-2 py-1.5 transition-colors duration-500 md:block ${
            scrolled ? "glass" : "border border-transparent"
          }`}
        >
          <ul className="flex items-center">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group block rounded-full px-4 py-2 text-[14px] font-semibold text-dim transition-colors hover:text-text"
                  style={{fontVariationSettings: '"wdth" 115'}}
                >
                  {/* On hover the label rolls up and a foil copy rolls in. */}
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      {l.label}
                    </span>
                    <span
                      aria-hidden
                      className="foil-text absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                    >
                      {l.label}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden md:inline-block">
            <Link href="/#contact" className="btn-foil px-5 py-2.5 text-sm">
              Say hello
            </Link>
          </Magnetic>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="glass rounded-full px-5 py-2.5 text-sm font-bold md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 top-20 z-[-1] overflow-y-auto bg-void md:hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 40% at 80% 10%, rgba(169,155,255,0.25), transparent 70%), radial-gradient(50% 40% at 10% 90%, rgba(255,139,209,0.2), transparent 70%)",
          }}
        />
        <nav aria-label="Mobile" className="shell relative pb-10 pt-6">
          <ul>
            {[...links, {label: "Say hello", href: "/#contact"}].map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display block py-5 text-[11.5vw] leading-none"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-dim">{SITE.tagline}</p>
        </nav>
      </div>
    </header>
  );
}
