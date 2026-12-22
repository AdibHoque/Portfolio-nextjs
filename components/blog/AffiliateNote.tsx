import Link from "next/link";
import css from "./Post.module.css";
import {SITE} from "@/constants/site";

// Shown before the first link of any post that earns a commission, so the
// disclosure is read before a reader can click.
export default function AffiliateNote() {
  return (
    <p className={css.note}>
      This post has affiliate links. If you buy through one, I may earn a
      commission at no extra cost to you. {SITE.amazonDisclosure}{" "}
      <Link href="/disclosure" className="link font-semibold">
        How I choose and disclose
      </Link>
      .
    </p>
  );
}
