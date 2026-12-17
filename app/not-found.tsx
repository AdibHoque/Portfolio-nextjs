import Link from "next/link";
import PageHalo from "@/components/PageHalo";

export default function NotFound() {
  return (
    <main className="relative isolate">
      <PageHalo />
      <div className="shell pb-28 pt-36 sm:pb-36 sm:pt-44">
        <p aria-hidden className="display outline-text text-[clamp(6rem,26vw,22rem)]">
          404
        </p>
        <h1 className="title mt-6 text-[clamp(2.5rem,6vw,4.5rem)]">This page isn’t here</h1>
        <p className="lead mt-6 max-w-[40ch] text-[1.4rem] leading-[1.45] text-dim">
          It may have moved, or the link may have a typo.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-foil">
            Go to the homepage
          </Link>
          <Link href="/journal" className="btn-glass">
            Read the journal
          </Link>
        </div>
      </div>
    </main>
  );
}
