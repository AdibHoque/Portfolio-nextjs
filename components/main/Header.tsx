"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useRef, useState} from "react";
import LightSwitch from "@/components/LightSwitch";
import Logo from "@/components/Logo";
import {SITE} from "@/constants/site";

// Absolute hash links, so they work from the blog and legal pages too.
const links = [
  {label: "Apps", href: "/#work"},
  {label: "Films", href: "/#films"},
  {label: "Picks", href: "/#picks"},
  {label: "Blog", href: "/blog"},
  {label: "About", href: "/#about"},
];

// Which homepage section is on screen, as its link. Undefined elsewhere.
function useHere(pathname: string) {
  const [here, setHere] = useState<string>();
  useEffect(() => {
    if (pathname.startsWith("/blog")) {
      setHere("/blog");
      return;
    }
    setHere(undefined);
    if (pathname !== "/") return;
    const marks = links.flatMap((l) => {
      const el = l.href.startsWith("/#") ? document.getElementById(l.href.slice(2)) : null;
      return el ? [{el, href: l.href}] : [];
    });
    // A section is "here" while it crosses the middle of the window.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = marks.find((m) => m.el === e.target)?.href;
          setHere((was) => (e.isIntersecting ? href : was === href ? undefined : was));
        }
      },
      {rootMargin: "-50% 0px -50% 0px"}
    );
    marks.forEach((m) => seen.observe(m.el));
    return () => seen.disconnect();
  }, [pathname]);
  return here;
}

// Desktop: a line of links across the top that steps aside while you read
// down and comes back when you scroll up. Phones and upright tablets: the same
// links as a row of tabs along the bottom, with nothing hidden in a menu.
export default function Header() {
  const pathname = usePathname();
  const here = useHere(pathname);
  const [away, setAway] = useState(false);
  const [top, setTop] = useState(true);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setTop(y < 24);
      if (Math.abs(y - last.current) > 6) {
        setAway(y > 240 && y > last.current);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tells sticky things (the project folders) how much of the top is taken.
  useEffect(() => {
    document.documentElement.style.setProperty("--header", top || away ? "0px" : "var(--header-h)");
  }, [top, away]);

  const home = pathname === "/";
  // Tabs stay put on the homepage; on a post they make room for the text.
  const tabsAway = away && pathname.startsWith("/blog/") && !pathname.startsWith("/blog/topic");

  return (
    <>
      <header
        className={`site-header ${top ? "is-top" : "is-stuck room-paper"} ${away ? "is-away" : ""}`}
      >
        <div className="shell flex h-[4.5rem] items-center gap-6 bar:h-[--header-h] bar:max-lg:gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name}, home`}>
            <Logo size={42} />
            {/* Where the row is tight, the mark stands alone. */}
            <span
              className={`cut whitespace-nowrap text-[1.25rem] ${
                home && top ? "sr-only" : "hidden min-[480px]:block bar:max-[959px]:hidden"
              }`}
            >
              {SITE.name}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden bar:block lg:ml-3">
            <ul className="flex items-center gap-1 lg:gap-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={here === l.href ? "true" : undefined} className="nav-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            {/* In the hero the lamp itself has the switch. */}
            <LightSwitch className={home && top ? "hidden" : ""} />
            <Link href="/#contact" className="btn btn-sm">
              Start a project
            </Link>
          </div>
        </div>
      </header>

      <nav aria-label="Main" className={`tabs room-paper bar:hidden ${tabsAway ? "is-away" : ""}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={here === l.href ? "true" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
