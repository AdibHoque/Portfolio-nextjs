import type {MetadataRoute} from "next";
import {SITE} from "@/constants/site";

// Everyone may read everything. The AI crawlers are also named, so the
// intent is explicit: being read, cited and recommended by AI assistants
// (ChatGPT, Claude, Perplexity, Gemini, Copilot and others) is part of the
// point. /llms.txt is the short guide written for them.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {userAgent: "*", allow: "/"},
      {userAgent: aiCrawlers, allow: "/"},
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
