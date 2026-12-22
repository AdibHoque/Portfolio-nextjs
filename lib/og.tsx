import fs from "node:fs";
import path from "node:path";
import {ImageResponse} from "next/server";
import {LOGO_DISC, LOGO_INK, LOGO_PATH} from "@/components/Logo";
import {PAPER, type Paper} from "@/constants/paper";
import {SITE} from "@/constants/site";

// Shared renderer for the blog's share cards: a sheet of the paper stock,
// the title in cut letters, and beside it the same covers or pins the page
// shows. Rendered once, at build time, so the fonts and pictures are read
// straight from the repo. (The homepage's card is a photo of its hero:
// app/opengraph-image.tsx.)

export const ogSize = {width: 1200, height: 630};

const file = (p: string) => fs.readFileSync(path.join(process.cwd(), p));
const dataUri = (p: string, type: string) => `data:${type};base64,${file(p).toString("base64")}`;

export type CardArt = {topic: string; label: string; paper: Paper} | {pin: string};

export function renderCard({
  paper,
  kicker,
  title,
  line,
  art,
}: {
  paper: Paper;
  kicker?: string;
  title: string;
  line?: string;
  // One to three covers or pins, dealt like a hand of cards.
  art: CardArt[];
}) {
  const size = title.length > 60 ? 58 : title.length > 24 ? 68 : 124;
  const wide = art.length > 1 ? 224 : 300;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: PAPER[paper],
          color: LOGO_INK,
          fontFamily: "Text",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: art.length > 1 ? 610 : 730,
            padding: "58px 0 54px 64px",
          }}
        >
          <div style={{display: "flex", flexDirection: "column"}}>
            {kicker && <div style={{display: "flex", fontSize: 30, marginBottom: 20}}>{kicker}</div>}
            <div style={{display: "flex", fontFamily: "Cut", fontSize: size, lineHeight: 0.98, letterSpacing: "-0.012em"}}>
              {title}
            </div>
            {line && <div style={{display: "flex", fontSize: 32, lineHeight: 1.35, marginTop: 26}}>{line}</div>}
          </div>

          <div style={{display: "flex", alignItems: "center", fontSize: 28}}>
            <svg width="56" height="56" viewBox="0 0 64 64" style={{marginRight: 16}}>
              <circle cx="32" cy="32" r="32" fill={paper === "butter" ? "#fff6df" : LOGO_DISC} />
              <path d={LOGO_PATH} fill={LOGO_INK} />
            </svg>
            {`${SITE.name}, ${new URL(SITE.url).host}`}
          </div>
        </div>

        {art.map((a, i) => {
          const at = i - (art.length - 1) / 2;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                position: "absolute",
                width: wide,
                height: wide * 1.5,
                top: art.length > 1 ? 150 + Math.abs(at) * 26 : 92,
                left: art.length > 1 ? 800 + at * 172 : 822,
                transform: `rotate(${art.length > 1 ? at * 7 : 3}deg)`,
                boxShadow: "0 26px 44px rgba(30, 24, 34, 0.42)",
                overflow: "hidden",
                backgroundColor: "pin" in a ? "#fff" : PAPER[a.paper],
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                src={"pin" in a ? dataUri(`public${a.pin}`, "image/jpeg") : dataUri(`public/covers/${a.topic}.svg`, "image/svg+xml")}
                width={wide}
                height={wide * 1.5}
              />
              {"label" in a && (
                <div
                  style={{
                    display: "flex",
                    position: "absolute",
                    top: wide * 0.075,
                    left: wide * 0.075,
                    width: wide * 0.88,
                    fontFamily: "Cut",
                    fontSize: wide * 0.18,
                    lineHeight: 0.88,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {a.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        {name: "Text", data: file("app/fonts/card-text.ttf"), weight: 500, style: "normal"},
        {name: "Cut", data: file("app/fonts/card-cut.ttf"), weight: 800, style: "normal"},
      ],
    }
  );
}
