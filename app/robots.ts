import type { MetadataRoute } from "next";
import { SITE } from "../lib/services";

/* 네이버(Yeti)·구글·빙·다음과 AI 검색 로봇에게 모두 공개 */
const BOTS = [
  "Yeti", "Googlebot", "Bingbot", "Daum", "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: BOTS, allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
