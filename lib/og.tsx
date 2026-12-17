import {ImageResponse} from "next/server";
import {SITE} from "@/constants/site";

// Shared renderer for social cards (the site card and one per journal post).
// Satori needs static TTF files, so the two faces are fetched from Google
// Fonts at build time as fixed instances: Archivo expanded bold, Literata
// italic. If the fetch fails the card still renders in the default face.

export const ogSize = {width: 1200, height: 630};

type Font = {name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" | "italic"};

async function googleFont(query: string, name: string, weight: 400 | 700, style: Font["style"]) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${query}`).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${name}`);
  const data = await fetch(url).then((r) => r.arrayBuffer());
  return {name, data, weight, style} satisfies Font;
}

async function loadFonts(): Promise<Font[]> {
  try {
    return await Promise.all([
      googleFont("Archivo:wdth,wght@125,700", "Archivo", 700, "normal"),
      googleFont("Literata:ital,wght@1,400", "Literata", 400, "italic"),
    ]);
  } catch {
    return [];
  }
}

const velvet = "#2A0E1C";
const blush = "#F4E9E6";
const rose = "#E7A3AD";
const mutedDark = "#C8AEB8";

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
          padding: "64px 72px",
          background: velvet,
          color: blush,
          fontFamily: "Archivo",
        }}
      >
        <div style={{display: "flex", fontSize: 30, color: rose, fontFamily: "Literata", fontStyle: "italic"}}>
          {kicker}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: long ? 76 : 116,
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            maxWidth: 1040,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(244,233,230,0.2)",
            paddingTop: 26,
          }}
        >
          <div style={{display: "flex", fontSize: 28, color: mutedDark, maxWidth: 760, lineHeight: 1.35}}>
            {line}
          </div>
          <div style={{display: "flex", fontSize: 28, fontWeight: 700, color: rose}}>
            {new URL(SITE.url).host}
          </div>
        </div>
      </div>
    ),
    {...ogSize, fonts}
  );
}
