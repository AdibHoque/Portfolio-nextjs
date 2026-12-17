import VideoTile from "@/components/main/VideoTile";
import {SITE} from "@/constants/site";
import {ads, type Ad} from "@/constants/films";

const byId = (id: string) => ads.find((a) => a.id === id) as Ad;

// Each row pairs a reel with a widescreen film. Inside a row every item's
// flex-grow is its width-to-height ratio, so both share one height and every
// film keeps its real shape. On phones the rows dissolve into one grid where
// the reels sit side by side and the widescreen films span the width.
const rows: {id: string; order: string}[][] = [
  [
    {id: "salon-ad", order: "order-1"},
    {id: "cinder-grill", order: "order-3"},
  ],
  [
    {id: "restaurant-bakery", order: "order-4"},
    {id: "restaurant-menu-ad", order: "order-2"},
  ],
];

const ratio = (ad: Ad) => (ad.aspect === "9:16" ? 9 / 16 : 16 / 9);

export default function Films() {
  const channel = SITE.socials.youtube || SITE.socials.facebook;

  return (
    <section id="films" aria-labelledby="films-title" className="on-velvet">
      <div className="shell py-20 sm:py-28">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="films-title"
            className="title text-[clamp(2.75rem,7vw,5.25rem)] lg:col-span-7"
          >
            {SITE.films.title}
          </h2>
          <p className="max-w-[46ch] font-serif text-lg leading-[1.65] text-blush lg:col-span-5">
            {SITE.films.intro}
          </p>
        </header>

        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 sm:flex sm:flex-col sm:gap-14 lg:mt-20">
          {rows.map((row, r) => (
            <div key={r} className="contents sm:flex sm:gap-5">
              {row.map(({id, order}) => {
                const ad = byId(id);
                const wide = ad.aspect === "16:9";
                return (
                  <div
                    key={id}
                    className={`min-w-0 ${order} sm:order-none ${wide ? "col-span-2" : ""}`}
                    style={{flex: `${ratio(ad)} 1 0%`}}
                  >
                    <VideoTile
                      ad={ad}
                      sizes={wide ? "(min-width: 640px) 70vw, 92vw" : "(min-width: 640px) 26vw, 46vw"}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-dark">
          Made for{" "}
          <a href="https://cognitionireland.com" target="_blank" rel="noopener" className="link text-blush">
            Cognition Ireland
          </a>
          . Videos stream from the studio’s own server when you press play.
        </p>

        {/* The other half of the film work: documentaries. */}
        <div className="mt-24 grid gap-8 border-t border-line-dark pt-12 lg:mt-32 lg:grid-cols-12 lg:gap-10">
          <h3 className="title text-[2rem] sm:text-[2.5rem] lg:col-span-5">
            {SITE.films.docsTitle}
          </h3>
          <div className="lg:col-span-7">
            <p className="max-w-[56ch] font-serif text-lg leading-[1.65] text-blush">
              {SITE.films.docs}
            </p>
            <ul className="mt-8 border-t border-line-dark">
              {SITE.films.docsSubjects.map((s) => (
                <li key={s} className="border-b border-line-dark py-4 text-[17px] text-blush">
                  {s}
                </li>
              ))}
            </ul>
            {channel && (
              <a
                href={channel}
                target="_blank"
                rel="noopener"
                className="btn-ghost-dark mt-8"
              >
                Watch on my channel
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
