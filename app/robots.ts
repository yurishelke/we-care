import type { MetadataRoute } from "next";

/* AEO/GEO: welcome AI *search & live-fetch* crawlers so they can read the
   homepage and its JSON-LD (FAQPage/LocalBusiness in layout.tsx) and cite us,
   while opting OUT of dedicated *model-training* crawlers. Each agent gets its
   own User-Agent block (Next.js emits one stanza per string) because most
   crawlers honor only the single most-specific match rather than merging with
   `User-agent: *`. */

// Search / live-fetch agents: allow indexing + citation.
const SEARCH_CRAWLERS = [
  "Googlebot",       // Google search + AI Overviews / AI Mode
  "Bingbot",         // Bing + Copilot
  "OAI-SearchBot",   // OpenAI search grounding/citations
  "ChatGPT-User",    // ChatGPT live link reads (user-initiated)
  "Claude-SearchBot",// Anthropic search/citations
  "Claude-User",     // Claude live browsing (user-initiated)
  "PerplexityBot",   // Perplexity answer engine
  "Applebot",        // Apple search / Siri / Apple Intelligence
];

// Dedicated training-only agents: disallow (search without training).
const TRAINING_CRAWLERS = [
  "GPTBot",        // OpenAI model training
  "ClaudeBot",     // Anthropic model training
  "Google-Extended", // Gemini / Vertex AI training
];

const SITE_URL = "https://wecareforparents.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      ...SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      ...TRAINING_CRAWLERS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}