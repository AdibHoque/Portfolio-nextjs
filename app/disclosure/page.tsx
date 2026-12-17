import type {Metadata} from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import {SITE} from "@/constants/site";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: "How affiliate links work on adibhoque.me and in Velvet & Vanity pins, and how products are chosen.",
  alternates: {canonical: "/disclosure"},
};

export default function Disclosure() {
  return (
    <LegalPage title="Affiliate disclosure" updated="December 17, 2026">
      <p>
        Some links in the journal and in my Velvet &amp; Vanity pins on Pinterest
        are affiliate links. If you click one and buy something, the store may
        pay me a commission. You pay the same price either way.
      </p>

      <h2>Amazon</h2>
      <p>
        {SITE.amazonDisclosure} I’m a participant in the Amazon Services LLC
        Associates Program, an affiliate advertising program designed to provide
        a means for sites to earn advertising fees by advertising and linking to
        Amazon.com.
      </p>

      <h2>How you can tell</h2>
      <ul>
        <li>
          Every post with affiliate links says so at the top, before the first
          link.
        </li>
        <li>
          Product links are marked as sponsored in the page code, so search
          engines don’t count them as editorial endorsements.
        </li>
        <li>
          Pins that lead to an affiliate post say it in the pin description.
        </li>
      </ul>

      <h2>How products are chosen</h2>
      <p>
        I pick products for what they are and who they suit, not for the
        commission. Unless a post says I’ve used something, I haven’t
        tested it myself: the picks are researched from listings, reviews and
        gift guides, and the post says so. I leave prices out because they
        change daily; the store shows the current one.
      </p>
      <p>
        Nobody pays to be featured, and no brand reviews a post before it goes
        up. If that ever changes for a post, the post will say so plainly.
      </p>

      <h2>Questions</h2>
      <p>
        Email me at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. The{" "}
        <Link href="/privacy">privacy policy</Link> explains what happens to your
        data when you click a link.
      </p>
    </LegalPage>
  );
}
