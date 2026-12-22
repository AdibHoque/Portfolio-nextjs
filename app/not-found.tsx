import Link from "next/link";
import css from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className="room room-paper overflow-x-clip pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="shell grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="cut cut-xl">This page was cut</h1>
          <p className="lead mt-7 max-w-[34ch] text-soft">It may have moved, or the link may have a typo.</p>
          <p className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn">
              Go to the homepage
            </Link>
            <Link href="/blog" className="btn btn-paper">
              Read the blog
            </Link>
          </p>
        </div>

        {/* The hole it left, and the page itself, slipped out of place. */}
        <div aria-hidden className={`lg:col-span-6 ${css.cutting}`}>
          <span className={css.hole} />
          <span className={css.slipped}>
            <span className={css.page}>
              <span className="cut">404</span>
              <i />
              <i />
              <i />
            </span>
          </span>
        </div>
      </div>
    </main>
  );
}
