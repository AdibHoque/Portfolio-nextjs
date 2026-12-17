import Link from "next/link";

export default function NotFound() {
  return (
    <main className="on-blush">
      <div className="shell pb-28 pt-16 sm:pb-36 sm:pt-24">
        <h1 className="display text-[clamp(3.5rem,12vw,8rem)]">Not found</h1>
        <p className="mt-8 max-w-[40ch] font-serif text-xl leading-[1.6]">
          There’s no page at this address. It may have moved, or the link may
          have a typo.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-wine">
            Go to the homepage
          </Link>
          <Link href="/journal" className="btn-ghost">
            Read the journal
          </Link>
        </div>
      </div>
    </main>
  );
}
