import Link from "next/link";
import {topics} from "@/lib/journal";

// Topic filter for the journal index and topic pages. `current` is a topic
// id, or "all" on the index. The current topic wears the foil.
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
                className={`inline-flex rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  active ? "text-void" : "border border-line-strong text-dim hover:border-[color:var(--text)] hover:text-text"
                }`}
                style={active ? {background: "var(--foil)", backgroundSize: "200% 100%"} : undefined}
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
