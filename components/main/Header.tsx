"use client";

import {useEffect, useRef, useState} from "react";

// Absolute hash links so they work from the journal and legal pages too.
const links = [
  {label: "Work", href: "/#build"},
  {label: "Films", href: "/#films"},
  {label: "Journal", href: "/journal"},
  {label: "About", href: "/#about"},
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Whether the panel was open on the previous render, so focus moves back to
  // the toggle only on a close, never on mount.
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Return focus after the panel has actually closed. Focusing in the same
  // tick as setOpen loses the race with the `hidden` attribute and focus
  // falls to <body>.
  useEffect(() => {
    if (wasOpen.current && !open) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <header className="on-velvet sticky top-0 z-40 border-b border-line-dark">
      <div className="shell flex h-16 items-center justify-between">
        <a
          href="/"
          className="title text-[17px] tracking-[-0.01em] text-blush"
          onClick={() => setOpen(false)}
        >
          Adib Hoque
        </a>

        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[15px] text-muted-dark transition-colors hover:text-blush"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/#contact" className="btn-rose px-5 py-2 text-sm">
                Say hello
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 flex h-10 items-center rounded-full px-3 text-[15px] text-muted-dark transition-colors hover:text-blush sm:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-line-dark sm:hidden">
        <nav aria-label="Mobile" className="shell pb-6 pt-2">
          <ul>
            {[...links, {label: "Say hello", href: "/#contact"}].map((l) => (
              <li key={l.href} className="border-b border-line-dark">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="title block py-4 text-2xl text-blush"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
