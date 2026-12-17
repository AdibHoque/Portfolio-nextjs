import Link from "next/link";
import {SITE} from "@/constants/site";

// Shown before the first link of any post that earns a commission, so the
// disclosure is read before a reader can click.
export default function AffiliateNote() {
  return (
    <p className="foil-border rounded-2xl bg-[rgba(255,139,209,0.08)] px-5 py-4 text-[15px] leading-relaxed text-text">
      This post has affiliate links. If you buy through one, I may earn a
      commission at no extra cost to you. {SITE.amazonDisclosure}{" "}
      <Link href="/disclosure" className="link font-bold">
        How I choose and disclose
      </Link>
      .
    </p>
  );
}
