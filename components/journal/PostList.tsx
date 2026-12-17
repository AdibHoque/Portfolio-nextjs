import Link from "next/link";
import {formatDate, topicById, type Post} from "@/lib/journal";

// The journal's index rows: date, title and summary, topic. On hover the
// title turns to foil. Used on the journal index and each topic page.
export default function PostList({
  posts,
  showTopic = true,
}: {
  posts: Post[];
  showTopic?: boolean;
}) {
  return (
    <ul className="border-t border-line">
      {posts.map((post) => {
        const topic = topicById(post.topic);
        return (
          <li
            key={post.slug}
            className="group relative grid gap-x-8 gap-y-2 border-b border-line py-8 md:grid-cols-[10rem_1fr_9rem]"
          >
            <p className="text-sm text-faint md:pt-2">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <div className="max-w-[46rem]">
              <h2 className="title text-[1.75rem] leading-[1.08] sm:text-[2.25rem]">
                <Link href={`/journal/${post.slug}`} className="transition-colors group-hover:foil-text">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 font-serif text-[17px] leading-[1.6] text-dim">{post.description}</p>
            </div>
            {showTopic && topic && (
              <p className="text-sm md:pt-2 md:text-right">
                <Link href={`/journal/topic/${topic.id}`} className="chip transition-colors hover:border-line-strong hover:text-text">
                  {topic.label}
                </Link>
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
