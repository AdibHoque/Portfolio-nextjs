import {SITE} from "@/constants/site";

const tools = ["Claude Code", "Lovable", "v0", "Codex", "Higgsfield", "ElevenLabs", "Pinterest", "Next.js"];

function Row({
  items,
  reverse = false,
  speed,
  tone,
}: {
  items: readonly string[];
  reverse?: boolean;
  speed: string;
  tone: "foil" | "night";
}) {
  // Two copies side by side; the track slides by half its width and loops.
  const run = (copy: number) => (
    <div aria-hidden={copy > 0} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${copy}-${i}`} className="flex items-center">
          <span
            className={`display whitespace-nowrap px-6 text-[13vw] leading-[1.05] sm:text-[8.5vw] lg:text-[6.5vw] ${
              tone === "foil" ? "text-void" : i % 2 ? "outline-text" : "text-text"
            }`}
          >
            {item}
          </span>
          <span aria-hidden className={`text-[5vw] lg:text-[3vw] ${tone === "foil" ? "text-void" : "foil-text"}`}>
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`overflow-hidden py-3 ${
        tone === "foil" ? "" : "border-y border-line bg-night"
      }`}
      style={tone === "foil" ? {background: "var(--foil)", backgroundSize: "200% 100%", animation: "foil-shift 10s linear infinite"} : undefined}
    >
      <div data-skew>
        <div
          className="marquee-track flex w-max"
          data-reverse={reverse ? "" : undefined}
          style={{["--speed" as string]: speed}}
        >
          {run(0)}
          {run(1)}
        </div>
      </div>
    </div>
  );
}

// Two crossing bands: the roles on foil, the tools on midnight. They lean
// with scroll speed (data-skew, driven by Motion.tsx).
export default function Marquee() {
  return (
    <section aria-label="Roles and tools" className="relative z-10 -my-4 overflow-x-clip py-16 sm:py-24">
      <div className="relative -rotate-[3deg] scale-[1.06]">
        <Row items={SITE.roles} speed="34s" tone="foil" />
      </div>
      <div className="relative -mt-3 rotate-[2deg] scale-[1.06]">
        <Row items={tools} reverse speed="48s" tone="night" />
      </div>
    </section>
  );
}
