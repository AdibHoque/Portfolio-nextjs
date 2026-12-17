import Image from "next/image";
import Link from "next/link";
import Holo from "@/components/fx/Holo";
import {SITE} from "@/constants/site";
import {ads} from "@/constants/films";
import {getPosts} from "@/lib/journal";

// What Adib does, as three holographic cards. Each one carries a small,
// live picture of the work itself: an agent building, a reel playing, pins
// being saved. The pictures are decoration (aria-hidden); the words say it.

type AbilityId = (typeof SITE.abilities)[number]["id"];

// Each card's foil accent, so the three read as one set and still differ.
const accent: Record<AbilityId, string> = {
  build: "var(--cyan)",
  create: "var(--iris)",
  curate: "var(--lime)",
};

function AgentWindow() {
  // What directing an agent looks like: a brief, then the agent's steps.
  const lines = [
    {who: "you", text: "Build a booking page for a hair salon."},
    {who: "agent", text: "Planning sections: hero, services, gallery, booking."},
    {who: "agent", text: "Writing the booking form and its confirmation."},
    {who: "you", text: "Make the buttons bigger on phones."},
    {who: "agent", text: "Updated. Preview is ready."},
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[rgba(5,7,14,0.75)] text-[12.5px] leading-[1.55]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-iris" />
        <span className="h-2 w-2 rounded-full bg-lime" />
        <span className="h-2 w-2 rounded-full bg-mint" />
        <span className="ml-2 text-[11px] text-faint">agent session</span>
      </div>
      <ol className="space-y-2 p-4">
        {lines.map((l, i) => (
          <li
            key={i}
            className="ability-line flex gap-2"
            style={{animationDelay: `${i * 1.1}s`}}
          >
            <span
              className="shrink-0 font-bold"
              style={{color: l.who === "you" ? "var(--iris)" : "var(--cyan)"}}
            >
              {l.who === "you" ? "You" : "Agent"}
            </span>
            <span className="text-dim">{l.text}</span>
          </li>
        ))}
        <li className="flex items-center gap-2 pt-1">
          <span className="h-3.5 w-[7px] bg-cyan" style={{animation: "blink 1s steps(1) infinite"}} />
        </li>
      </ol>
    </div>
  );
}

function ReelStrip() {
  // The four ad posters run past like film through a gate.
  const posters = [...ads, ...ads];
  return (
    <div className="relative h-[300px] overflow-hidden rounded-xl border border-line bg-void">
      <div className="absolute inset-x-0 top-0 flex flex-col gap-3 p-3" style={{animation: "film 22s linear infinite"}}>
        {posters.map((ad, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto] items-center gap-3">
            <Image
              src={ad.poster}
              alt=""
              width={ad.aspect === "9:16" ? 1080 : 1920}
              height={ad.aspect === "9:16" ? 1920 : 1080}
              sizes="240px"
              className="aspect-video w-full rounded-md object-cover"
            />
            <span className="text-[11px] text-faint">{ad.duration}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--void)_0%,transparent_22%,transparent_78%,var(--void)_100%)]" />
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[rgba(5,7,14,0.7)] px-2.5 py-1 text-[11px] font-bold text-text backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-iris" style={{animation: "rec 1.2s steps(1) infinite"}} />
        Rec
      </span>
    </div>
  );
}

function PinFan({titles}: {titles: string[]}) {
  // Three guides as pins, fanned like a board, with a save badge.
  const tints = [
    "linear-gradient(160deg,#8b93ff,#5aa9ff)",
    "linear-gradient(160deg,#d8f66a,#5ef2bf)",
    "linear-gradient(160deg,#4fe0f0,#5ef2bf)",
  ];
  return (
    <div className="relative h-[300px]">
      {titles.slice(0, 3).map((t, i) => (
        <div
          key={t}
          className="pin-card absolute top-4 w-[46%] rounded-xl p-3 text-void shadow-[0_30px_50px_-25px_rgba(0,0,0,0.9)]"
          style={{
            left: `${4 + i * 25}%`,
            rotate: `${(i - 1) * 9}deg`,
            background: tints[i],
            zIndex: i === 1 ? 2 : 1,
            animationDelay: `${i * 0.7}s`,
          }}
        >
          <div className="aspect-[2/3] rounded-lg bg-[rgba(5,7,14,0.14)] p-3">
            <p className="text-[10px] font-bold opacity-80">Velvet &amp; Vanity</p>
            <p className="mt-2 line-clamp-6 font-serif text-[14px] italic leading-[1.15]">{t}</p>
          </div>
          <span className="mt-2 flex justify-end">
            <span className="rounded-full bg-void px-2.5 py-1 text-[10px] font-bold text-text">Save</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Abilities() {
  // Real guides from the journal, gift guides first.
  const pinTitles = [...getPosts()]
    .sort((a, b) => Number(b.affiliate) - Number(a.affiliate))
    .map((p) => p.title);

  return (
    <section id="what-i-do" aria-labelledby="abilities-title" className="relative overflow-x-clip py-28 sm:py-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="abilities-title"
            data-split
            className="display text-[clamp(3.25rem,10vw,9.5rem)] lg:col-span-8"
          >
            Three crafts, one studio
          </h2>
          <p data-reveal className="lead max-w-[36ch] text-[1.35rem] leading-[1.45] text-dim lg:col-span-4">
            {SITE.description}
          </p>
        </div>

        <ul className="mt-16 grid gap-6 lg:grid-cols-3">
          {SITE.abilities.map((a, i) => (
            <li key={a.id} data-reveal data-delay={String(i * 0.12)} className="[perspective:1100px]">
              <Holo className="foil-border group flex h-full flex-col overflow-hidden rounded-[28px] bg-night p-6 sm:p-7">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
                  style={{background: accent[a.id]}}
                />
                <div aria-hidden className="relative">
                  {a.id === "build" && <AgentWindow />}
                  {a.id === "create" && <ReelStrip />}
                  {a.id === "curate" && <PinFan titles={pinTitles} />}
                </div>

                <div className="relative mt-8 flex flex-1 flex-col">
                  <p className="text-[15px] font-bold" style={{color: accent[a.id]}}>
                    {a.role}
                  </p>
                  <h3 className="title mt-3 text-[clamp(1.75rem,2.6vw,2.4rem)]">{a.title}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-dim">{a.line}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${a.role} work`}>
                    {a.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Link href={a.href} className="link text-[15px] font-bold text-text">
                      {a.id === "build" ? "See the apps" : a.id === "create" ? "Watch the ads" : "Read the picks"}
                    </Link>
                  </div>
                </div>
              </Holo>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
