import Image from "next/image";
import css from "./Cover.module.css";
import {PAPER} from "@/constants/paper";
import {pinned, topicById, type Post} from "@/lib/blog";

// A post as a magazine cover. A post with Velvet & Vanity pins wears the
// first one; every other post gets its topic's paper, name and drawing, so a
// new post needs no artwork. It is a picture only: the title is always set
// in text beside it.
export default function Cover({
  post,
  sizes,
  priority,
  className = "",
}: {
  post: Post;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const topic = topicById(post.topic)!;
  const pin = pinned(post)[0]?.pin;

  return (
    <span aria-hidden className={`${css.cover} ${className}`} style={{backgroundColor: PAPER[topic.paper]}}>
      {pin ? (
        <Image src={pin.image} alt="" width={pin.width} height={pin.height} sizes={sizes} priority={priority} />
      ) : (
        <>
          <span className={`cut ${css.masthead}`}>{topic.label}</span>
          <Image src={`/covers/${topic.id}.svg`} alt="" width={600} height={900} priority={priority} />
        </>
      )}
    </span>
  );
}
