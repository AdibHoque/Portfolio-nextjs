import Link from "next/link";
import Cover from "./Cover";
import css from "./Rack.module.css";
import {topicById, type Post} from "@/lib/blog";

// Posts as magazines on a shelf. The shelf is one row across the whole
// window, whatever the number of covers on it; pointing at a post lifts its
// cover out. `columns` is for wide screens; phones show two, tablets three.
export default function Rack({
  posts,
  columns = 5,
  heading: Heading = "h2",
}: {
  posts: Post[];
  columns?: 4 | 5;
  heading?: "h2" | "h3";
}) {
  return (
    <ul className={`${css.rack} ${columns === 4 ? css.four : css.five}`}>
      {posts.map((post) => (
        <li key={post.slug} className={css.item}>
          <div className={css.slot}>
            <Cover
              post={post}
              className={css.cover}
              sizes={`(min-width: 1024px) ${columns === 4 ? 24 : 19}vw, (min-width: 640px) 30vw, 45vw`}
            />
          </div>
          <Heading className={css.title}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </Heading>
          <p className={css.meta}>{topicById(post.topic)?.label}</p>
        </li>
      ))}
    </ul>
  );
}
