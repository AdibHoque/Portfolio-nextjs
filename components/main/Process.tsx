import Image from "next/image";
import css from "./Process.module.css";
import {archive, featured} from "@/constants/projects";
import {SITE} from "@/constants/site";

// How a product gets made: the featured project as its brief, its drawing,
// its marked-up draft and the live site. Then the apps written by hand,
// before AI, which is where the judgement in step three comes from.
export default function Process() {
  const {title, intro, prompt, steps} = SITE.process;
  const host = new URL(featured.link).host;
  const shots = [
    <div key="brief" className={css.sheet} style={tilt(-1.6)}>
      <div className={`${css.paper} ${css.brief}`}>
        <p>“{prompt}”</p>
      </div>
      <span className={css.fold} />
    </div>,
    <div key="drawing" className={css.sheet} style={tilt(1.2)} aria-hidden>
      <div className={`${css.paper} ${css.drawing}`}>
        <Drawing />
      </div>
    </div>,
    <div key="draft" className={css.sheet} style={tilt(-1.1)} aria-hidden>
      <div className={`${css.paper} ${css.page}`}>
        <Image src={featured.image} alt="" width={featured.imageWidth} height={featured.imageHeight} sizes="(min-width: 1024px) 30vw, 60vw" />
      </div>
      <svg viewBox="0 0 1343 946" className={css.marks}>
        <path pathLength={1} d="M700 345C520 310 150 318 128 470 108 640 420 652 640 640 900 626 1090 590 1070 470 1050 350 800 322 600 334" />
        <path pathLength={1} d="M170 905c120-22 260-20 390-6M190 925c110-14 230-14 350-4" />
      </svg>
      <span className={css.note} style={{right: "-3%", top: "24%", rotate: "2deg"}}>
        Bigger
      </span>
      <span className={css.note} style={{left: "44%", bottom: "3%", rotate: "-2deg"}}>
        Clearer button
      </span>
    </div>,
    <div key="live" className={css.sheet} style={tilt(0.8)} aria-hidden>
      <div className={`${css.paper} ${css.live}`}>
        <span className={css.bar}>{host}</span>
        <span className={`${css.shot} ${css.page}`}>
          <Image src={featured.image} alt="" width={featured.imageWidth} height={featured.imageHeight} sizes="(min-width: 1024px) 30vw, 60vw" />
        </span>
      </div>
    </div>,
  ];

  return (
    <section aria-labelledby="process-title" className="room room-paper relative z-[5] py-24 sm:py-32">
      <div className="shell">
        <h2 id="process-title" className="cut cut-xl">
          {title}
        </h2>
        <p className="lead mt-6 max-w-[34ch] sm:mt-8">{intro}</p>

        <ol className={`mt-12 sm:mt-16 ${css.steps}`}>
          {steps.map((s, i) => (
            <li key={s.name} className={css.step}>
              {shots[i]}
              <h3 className={`cut cut-md ${css.name}`}>
                {i + 1}. {s.name}
              </h3>
              <p className={css.line}>{s.line}</p>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-x-10 gap-y-10 border-t-2 border-ink pt-10 sm:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="cut cut-md">{SITE.work.archiveTitle}</h2>
            <p className="mt-4 max-w-[34ch] text-soft">{SITE.work.archiveIntro}</p>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {archive.map((p) => (
              <li key={p.title}>
                <h3 className="text-[1.25rem] font-bold leading-tight">
                  <a href={p.link} target="_blank" rel="noopener" className="link">
                    {p.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 max-w-[42ch] text-[1.0625rem] leading-normal text-soft">
                  {p.description}
                  {p.code && (
                    <>
                      {" "}
                      <a href={p.code} target="_blank" rel="noopener" className="link whitespace-nowrap font-semibold text-ink">
                        See the code
                        <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const tilt = (deg: number) => ({"--tilt": `${deg}deg`} as React.CSSProperties);

// The featured page as a white-on-blue drawing, on the screenshot's own grid.
function Drawing() {
  const shop = (x: number) => `M${x} 92h300v378h-300zM${x} 92l300 378M${x + 300} 92l-300 378`;
  return (
    <svg viewBox="0 0 1343 946" preserveAspectRatio="xMinYMin slice" fill="none" stroke="#f3fafd" strokeWidth="6" strokeLinejoin="round">
      <path d={[28, 356, 684, 1012].map(shop).join("")} strokeOpacity="0.5" />
      <path d="M60 28h170v36h-170zM1040 24h130v44h-130zM1190 24h110v44h-110z" />
      <g fill="#f3fafd" stroke="none">
        <path d="M160 352h470v56h-470zM160 442h540v56h-540zM160 532h600v56h-600z" />
        <path d="M160 690h500v16h-500zM160 728h470v16h-470zM160 766h300v16h-300z" fillOpacity="0.7" />
      </g>
      <path d="M160 818h200v58h-200zM384 818h180v58h-180z" />
      <path d="M1010 700v176M1050 716h180M1050 764h210M1050 812h170M1050 860h190" />
    </svg>
  );
}
