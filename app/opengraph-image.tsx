import fs from "node:fs";
import path from "node:path";
import {ogSize} from "@/lib/og";

// The site's share card: a photo of the homepage's own hero, kept beside this
// file. Take it again if the hero changes. Named by lib/meta.ts and by the
// Person schema's `image`.
export const size = ogSize;
export const contentType = "image/jpeg";

export default function OpengraphImage() {
  const photo = fs.readFileSync(path.join(process.cwd(), "app/share-card.jpg"));
  return new Response(photo, {headers: {"content-type": contentType}});
}
