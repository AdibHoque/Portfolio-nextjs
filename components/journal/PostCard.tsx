import Link from "next/link";
import Holo from "@/components/fx/Holo";
import {formatDate, topicById, type Post} from "@/lib/journal";

// A journal post as a holographic card: topic, title, summary, date. The
// whole card is the link (the title's link stretches over it).
export default function PostCard({post}: {post: Post}) {
  return (
    <Holo as="article" className="foil-border flex h-full flex-col rounded-[24px] bg-night p-6 sm:p-7">
      <p className="text-[14px] font-bold text-lime">{topicById(post.topic)?.label}</p>
      <h3 className="title mt-4 text-[1.6rem] leading-[1.08]">
        <Link href={`/journal/${post.slug}`} className="after:absolute after:inset-0 after:z-[4] after:rounded-[24px]">
          {post.title}
        </Link>
      </h3>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-dim">{post.description}</p>
      <p className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-[13px] text-faint">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.affiliate ? "Has affiliate links" : `${post.readingMinutes} min read`}</span>
      </p>
    </Holo>
  );
}
