import raw from "./projects.json";

// A product built by directing AI agents. Each one needs the screenshot's real
// pixel size so next/image reserves the right box and never crops it.
export interface BuiltProject {
  title: string;
  // One word of the title, for its folder tab on phones.
  short: string;
  // Plain-language type of product, e.g. "Online store".
  kind: string;
  // What the button to the live product says, e.g. "Visit the store".
  action: string;
  description: string;
  link: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  code: string | false;
  builtWith: string[];
  technologies: string[];
}

// An earlier app written by hand. Listed as text, without screenshots.
export interface ArchiveProject {
  title: string;
  description: string;
  link: string;
  code: string | false;
  technologies: string[];
}

const data = raw as {ai_built: BuiltProject[]; hand_coded: ArchiveProject[]};

// Order in the JSON is the order on the page; the first is featured.
export const built: BuiltProject[] = data.ai_built;
export const featured = built[0];
export const archive: ArchiveProject[] = data.hand_coded;
