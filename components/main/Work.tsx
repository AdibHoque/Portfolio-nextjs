import Image from "next/image";
import FolderTabs from "./work/FolderTabs";
import css from "./work/Work.module.css";
import {built} from "@/constants/projects";
import {SITE} from "@/constants/site";

// One sheet of the paper stock per project, in page order.
const papers = ["butter", "sage", "coral", "lilac"];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const folders = built.map((p, i) => ({...p, id: slug(p.title), paper: papers[i % papers.length]}));

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={`room-wall ${css.stack}`} style={{color: "var(--ink)"}}>
      <div className={css.row}>
        <div className={`shell ${css.rowIn}`}>
          <h2 id="work-title" className={`cut ${css.title}`}>
            {SITE.work.title}
          </h2>
          <FolderTabs items={folders.map(({id, title, short, paper}) => ({id, label: title, short, paper}))} />
        </div>
      </div>

      {folders.map((p) => (
        <FolderSheet key={p.id} p={p} />
      ))}
    </section>
  );
}

function FolderSheet({p}: {p: (typeof folders)[number]}) {
  return (
    <>
      <div id={p.id} className={css.mark} />
      <article data-folder={p.id} className={css.sheet} style={{"--paper": `var(--${p.paper})`} as React.CSSProperties}>
        <div className={`shell ${css.in}`}>
          <h3 className={`cut ${css.name}`}>{p.title}</h3>
          <div className={css.shot}>
            <a href={p.link} target="_blank" rel="noopener" tabIndex={-1} aria-hidden className="print">
              <Image
                src={p.image}
                alt=""
                width={p.imageWidth}
                height={p.imageHeight}
                sizes="(min-width: 820px) 64vw, 92vw"
              />
            </a>
          </div>
          <div className={css.words}>
            <p className={css.kind}>{p.kind}</p>
            <p className={css.about}>{p.description}</p>
            <p className={css.made}>Built with {listOf(p.builtWith)}.</p>
            <a href={p.link} target="_blank" rel="noopener" className={`btn ${css.visit}`}>
              {p.action}
              <span className="sr-only">
                {" "}
                {p.title} (opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </article>
    </>
  );
}

function listOf(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
