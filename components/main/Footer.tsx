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
    <footer className="on-velvet">
      <div className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="display whitespace-nowrap text-[clamp(2.5rem,9vw,4.5rem)]">{SITE.name}</p>
          <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-muted-dark">
            {SITE.tagline} The fastest way to reach me is{" "}
            <a href={`mailto:${SITE.email}`} className="link text-blush">
              {SITE.email}
            </a>
            .
          </p>
        </div>

        <nav aria-label="Profiles" className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-blush">Elsewhere</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {ownedProfiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="me noopener"
                  className="text-muted-dark transition-colors hover:text-blush"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site" className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-blush">This site</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {site.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-dark transition-colors hover:text-blush">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell">
        <div className="flex flex-col gap-2 border-t border-line-dark py-6 text-sm text-muted-dark sm:flex-row sm:justify-between">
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
