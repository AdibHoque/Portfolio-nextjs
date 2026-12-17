import Link from "next/link";
import {formatDate, topicById, type Post} from "@/lib/journal";

// The journal's index rows: date, title and summary, topic. Used on the
// homepage, the journal index and each topic page.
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
            className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[9.5rem_1fr_9rem]"
          >
            <p className="text-sm text-muted md:pt-1.5">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <div className="max-w-[46rem]">
              <h3 className="title text-[1.625rem] leading-[1.12] sm:text-[1.875rem]">
                <Link
                  href={`/journal/${post.slug}`}
                  className="decoration-1 underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2.5 font-serif text-[17px] leading-[1.6]">
                {post.description}
              </p>
            </div>
            {showTopic && topic && (
              <p className="text-sm md:pt-1.5 md:text-right">
                <Link href={`/journal/topic/${topic.id}`} className="link text-muted">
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
