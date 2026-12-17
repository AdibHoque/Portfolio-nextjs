import Link from "next/link";
import {topics} from "@/lib/journal";

// Topic filter for the journal index and topic pages. `current` is a topic
// id, or "all" on the index.
export default function TopicNav({current}: {current: string}) {
  const items = [{id: "all", label: "All posts", href: "/journal"}].concat(
    topics.map((t) => ({id: t.id, label: t.label, href: `/journal/topic/${t.id}`}))
  );

  return (
    <nav aria-label="Journal topics">
      <ul className="flex flex-wrap gap-2">
        {items.map((t) => {
          const active = t.id === current;
          return (
            <li key={t.id}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-ink bg-ink text-blush"
                    : "border-line-strong text-ink hover:border-ink"
                }`}
              >
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
