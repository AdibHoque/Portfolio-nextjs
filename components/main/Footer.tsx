import Link from "next/link";
import {SITE, ownedProfiles} from "@/constants/site";

const site = [
  {label: "Journal", href: "/journal"},
  {label: "RSS feed", href: "/journal/rss.xml"},
  {label: "Affiliate disclosure", href: "/disclosure"},
  {label: "Privacy", href: "/privacy"},
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night">
      <div className="shell grid gap-12 pb-10 pt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="lead max-w-[26ch] text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.25] text-text">
            {SITE.tagline}
          </p>
          <p className="mt-6 text-[15px] text-dim">
            The fastest way to reach me is{" "}
            <a href={`mailto:${SITE.email}`} className="link font-bold text-text">
              {SITE.email}
            </a>
            .
          </p>
        </div>

        <nav aria-label="Profiles" className="lg:col-span-3">
          <h2 className="title text-[1.1rem]">Elsewhere</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {ownedProfiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="me noopener" className="text-dim transition-colors hover:text-text">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site" className="lg:col-span-3">
          <h2 className="title text-[1.1rem]">This site</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {site.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-dim transition-colors hover:text-text">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The name, edge to edge. */}
      <p
        aria-hidden
        className="display foil-text select-none whitespace-nowrap text-center text-[9.4vw] leading-[0.82]"
      >
        {SITE.name}
      </p>

      <div className="shell">
        <div className="flex flex-col gap-2 border-t border-line py-6 text-[13px] text-faint sm:flex-row sm:justify-between">
          <p>{SITE.amazonDisclosure}</p>
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
