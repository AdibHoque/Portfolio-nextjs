import Link from "next/link";
import LastOneOut from "./LastOneOut";
import {SITE, ownedProfiles} from "@/constants/site";

const site = [
  {label: "Blog", href: "/blog"},
  {label: "RSS feed", href: "/blog/rss.xml"},
  {label: "Affiliate disclosure", href: "/disclosure"},
  {label: "Privacy", href: "/privacy"},
];

export default function Footer() {
  return (
    <footer className="room room-green relative z-10 pb-[--tabs-h]">
      <div className="shell pt-14 sm:pt-16">
        <LastOneOut />

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t-2 border-rule pt-10 sm:grid-cols-12">
          <div className="sm:col-span-12 lg:col-span-6">
            <p className="text-[1.25rem] font-bold leading-snug">{SITE.name}</p>
            <p className="mt-1 max-w-[36ch] text-soft">{SITE.tagline}</p>
            <p className="mt-5">
              <a href={`mailto:${SITE.email}`} className="link font-semibold">
                {SITE.email}
              </a>
            </p>
          </div>

          <nav aria-label="Profiles" className="sm:col-span-7 lg:col-span-3">
            <h2 className="font-bold">Elsewhere</h2>
            <ul className="mt-3 grid max-w-[18rem] grid-cols-2 gap-x-6 gap-y-1">
              {ownedProfiles.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="me noopener" className="inline-block py-1 text-soft transition-colors hover:text-lamp">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site" className="sm:col-span-5 lg:col-span-3">
            <h2 className="font-bold">This site</h2>
            <ul className="mt-3 grid gap-y-1">
              {site.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-soft transition-colors hover:text-lamp">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-1 py-7 text-[0.9375rem] text-soft sm:flex-row sm:justify-between sm:gap-10">
          <p>{SITE.amazonDisclosure}</p>
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
