// Video work. Ads are made for Cognition Ireland; the videos themselves are
// served from the studio's media domain (Cloudflare R2), and the posters are
// copied into public/work/ads so the page renders without them.

export type Aspect = "9:16" | "16:9";

export interface Ad {
  id: string;
  title: string;
  businessType: string;
  aspect: Aspect;
  poster: string;
  posterAlt: string;
  videoSrc: string;
  duration: string;
}

const media = "https://media.cognitionireland.com";

export const ads: Ad[] = [
  {
    id: "salon-ad",
    title: "Glow Studio",
    businessType: "Hair and beauty",
    aspect: "9:16",
    poster: "/work/ads/salon-ad.webp",
    posterAlt:
      "A woman with glossy waves and red lipstick smiles at herself in a salon mirror ringed with bulbs, a lit Christmas tree behind her",
    videoSrc: `${media}/salon-ad-web.mp4`,
    duration: "0:30",
  },
  {
    id: "restaurant-menu-ad",
    title: "They’ll come hungry",
    businessType: "Restaurants",
    aspect: "9:16",
    poster: "/work/ads/restaurant-menu-ad.webp",
    posterAlt:
      "A candlelit table spread with wagyu nigiri, a cheeseburger, roast duck, biryani in a copper pot, grilled short ribs and truffle pasta",
    videoSrc: `${media}/restaurant-menu-ad-web.mp4`,
    duration: "0:30",
  },
  {
    id: "cinder-grill",
    title: "Cinder Grill & Kitchen",
    businessType: "Restaurants",
    aspect: "16:9",
    poster: "/work/ads/cinder-grill.webp",
    posterAlt:
      "A smiling host in a waistcoat holds the door open to a vaulted grill restaurant with a meat counter",
    videoSrc: `${media}/cinder-grill.mp4`,
    duration: "0:30",
  },
  {
    id: "restaurant-bakery",
    title: "Restaurant and bakery",
    businessType: "Restaurants",
    aspect: "16:9",
    poster: "/work/ads/restaurant-bakery.webp",
    posterAlt: "A waiter carving a steak at a candlelit table for two in a restaurant",
    videoSrc: `${media}/restaurant-bakery.mp4`,
    duration: "0:30",
  },
];

// The hero frame. Each entry is a real piece of work shown at its real shape;
// `ratio` is width / height of the image, so the frame takes that exact shape.
export interface Frame {
  id: string;
  label: string;
  // Shown after the label on its tab; empty for a browser screenshot.
  format: string;
  ratio: number;
  src: string;
  alt: string;
  caption: string;
}

export const frames: Frame[] = [
  {
    id: "app",
    label: "App",
    format: "",
    ratio: 1663 / 946,
    src: "/ProjectImages/ChessReviewer.png",
    alt: "Game Review Genie analysing a chess game, with moves graded down the side",
    caption: "Game Review Genie, a chess reviewer I built with Lovable.",
  },
  {
    id: "reel",
    label: "Reel",
    format: "9:16",
    ratio: 9 / 16,
    src: "/work/ads/salon-ad.webp",
    alt: "A woman smiling at herself in a salon mirror ringed with bulbs",
    caption: "Glow Studio, a Christmas salon ad for Cognition Ireland.",
  },
  {
    id: "wide",
    label: "Widescreen",
    format: "16:9",
    ratio: 16 / 9,
    src: "/work/ads/cinder-grill.webp",
    alt: "A host holding the door open to a vaulted grill restaurant",
    caption: "Cinder Grill & Kitchen, a restaurant ad for Cognition Ireland.",
  },
];
