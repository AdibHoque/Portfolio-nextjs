import {SITE} from "@/constants/site";

// Amazon product link with the store ID. Amazon's policies require the full
// amazon.com link (no shorteners or cloaking), so this is what every product
// card and inline Amazon link uses.
export function amazonLink(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${SITE.amazonTag}`;
}

// True for Amazon store links only (amazon.com, www.amazon.co.uk, ...), not
// for other Amazon sites such as the Associates help pages, which are cited
// as sources and must not carry the store ID.
export function isAmazon(href: string): boolean {
  try {
    const host = new URL(href).hostname;
    return /^(www\.)?amazon\.(com|ca|co\.uk|de|fr|it|es|in|com\.au|co\.jp)$/.test(host);
  } catch {
    return false;
  }
}

// Adds the store ID to an Amazon link that was pasted without one.
// A link that already has one is returned exactly as given.
export function withAmazonTag(href: string): string {
  if (!isAmazon(href)) return href;
  const url = new URL(href);
  if (url.searchParams.has("tag")) return href;
  url.searchParams.set("tag", SITE.amazonTag);
  return url.toString();
}
