import {llmsFullTxt} from "@/lib/llms";

// The guide for AI assistants plus the full text of every journal post (see
// lib/llms.ts). Built at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), {
    headers: {"Content-Type": "text/plain; charset=utf-8"},
  });
}
