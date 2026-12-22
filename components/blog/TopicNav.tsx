import Link from "next/link";
import {topics} from "@/lib/blog";

// The topics, above the shelves. `current` is a topic id, or "all" on the
// index.
export default function TopicNav({current}: {current: string}) {
  const items = [{id: "all", label: "All posts", href: "/blog"}].concat(
    topics.map((t) => ({id: t.id, label: t.label, href: `/blog/topic/${t.id}`}))
  );

  return (
    <nav aria-label="Blog topics">
      <ul className="-mx-3 flex flex-wrap gap-x-1 gap-y-0.5 sm:gap-x-2">
        {items.map((t) => (
          <li key={t.id}>
            <Link href={t.href} aria-current={t.id === current ? "page" : undefined} className="nav-link text-[1.125rem]">
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
