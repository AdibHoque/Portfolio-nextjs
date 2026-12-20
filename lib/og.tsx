import {ImageResponse} from "next/server";
import {LOGO_FOIL, LOGO_PATH} from "@/components/Logo";
import {SITE} from "@/constants/site";

// Shared renderer for social cards (the site card and one per journal post).
// Satori needs static TTF files, so the two faces are fetched from Google
// Fonts at build time as fixed instances: Anybody at its widest and
// heaviest, Fraunces italic. If the fetch fails the card still renders in
// the default face.

export const ogSize = {width: 1200, height: 630};

type Font = {name: string; data: ArrayBuffer; weight: 400 | 800; style: "normal" | "italic"};

async function googleFont(query: string, name: string, weight: Font["weight"], style: Font["style"]) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${query}`).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${name}`);
  const data = await fetch(url).then((r) => r.arrayBuffer());
  return {name, data, weight, style} satisfies Font;
}

async function loadFonts(): Promise<Font[]> {
  try {
    return await Promise.all([
      googleFont("Anybody:wdth,wght@150,800", "Anybody", 800, "normal"),
      googleFont("Fraunces:ital,wght@1,400", "Fraunces", 400, "italic"),
    ]);
  } catch {
    return [];
  }
}

const voidC = "#05070e";
const text = "#eef3ff";
const dim = "#a8b4cc";
const foil = "linear-gradient(100deg, #8b93ff 0%, #5aa9ff 25%, #4fe0f0 50%, #5ef2bf 72%, #d8f66a 100%)";

export async function renderCard({
  kicker,
  title,
  line,
}: {
  kicker: string;
  title: string;
  line: string;
}) {
  const fonts = await loadFonts();
  const long = title.length > 40;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          backgroundColor: voidC,
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(139,147,255,0.35), transparent 45%), radial-gradient(circle at 92% 10%, rgba(79,224,240,0.28), transparent 40%), radial-gradient(circle at 70% 110%, rgba(90,169,255,0.3), transparent 45%)",
          color: text,
          fontFamily: "Anybody",
        }}
      >
        <div style={{display: "flex", fontSize: 32, color: dim, fontFamily: "Fraunces", fontStyle: "italic"}}>
          {kicker}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: long ? 60 : 108,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            textTransform: long ? "none" : "uppercase",
            maxWidth: 1060,
          }}
        >
          {title}
        </div>

        <div style={{display: "flex", flexDirection: "column"}}>
          <div style={{display: "flex", height: 4, width: "100%", backgroundImage: foil, borderRadius: 4}} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              paddingTop: 24,
            }}
          >
            <div style={{display: "flex", fontSize: 30, color: dim, maxWidth: 800, lineHeight: 1.3, fontFamily: "Fraunces", fontStyle: "italic"}}>
              {line}
            </div>
            <div style={{display: "flex", alignItems: "center", gap: 16, fontSize: 26, fontWeight: 800, color: text}}>
              <div
                style={{
                  display: "flex",
                  width: 48,
                  height: 48,
                  borderRadius: 48 * (14 / 64),
                  backgroundImage: LOGO_FOIL,
                }}
              >
                <svg width="48" height="48" viewBox="0 0 64 64">
                  <path d={LOGO_PATH} fill={voidC} />
                </svg>
              </div>
              {new URL(SITE.url).host}
            </div>
          </div>
        </div>
      </div>
    ),
    {...ogSize, fonts}
  );
}
