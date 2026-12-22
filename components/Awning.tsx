import css from "./Awning.module.css";

// The striped awning of the Velvet & Vanity shop front. It marks the shop on
// the homepage and the way into the blog's shelves.
export default function Awning({className = ""}: {className?: string}) {
  return <div aria-hidden className={`${css.awning} ${className}`} />;
}
