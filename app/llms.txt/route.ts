import {llmsTxt} from "@/lib/llms";

// The short guide for AI assistants (see lib/llms.ts). Built at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), {
    headers: {"Content-Type": "text/plain; charset=utf-8"},
  });
}
