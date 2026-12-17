import {jsonLd} from "@/lib/schema";

// One JSON-LD block. Nodes refer to the site-wide Person, WebSite and Brand
// by @id (see lib/schema.ts).
export default function JsonLd({graph}: {graph: object[]}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd(graph)}} />;
}
