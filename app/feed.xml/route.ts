import { UPDATED, plans } from "../../lib/pageplan";
import { servicePages } from "../../lib/servicepages";
import { SITE } from "../../lib/services";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const date = new Date(`${UPDATED}T09:00:00+09:00`).toUTCString();
  const items = [
    ...servicePages.map((s) => ({
      path: `/services/${s.slug}`,
      title: s.title,
      text: [s.lead, ...s.sections.map((x) => [x.h, x.p ?? "", ...(x.list ?? [])].join(" "))].join("\n"),
    })),
    ...plans.map((p) => ({
      path: p.path,
      title: p.title,
      text: [p.hooked ? "" : p.lead.text, p.fact, p.townLine, ...p.cards.map((c) => `${c.heading}. ${c.text}`)].filter(Boolean).join("\n"),
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}</link>
<description>주방후드·침니후드·아일랜드후드 교체 안내</description>
<language>ko</language>
<lastBuildDate>${date}</lastBuildDate>
<atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map((i) => `<item><title>${esc(i.title)}</title><link>${SITE.url}${i.path}</link><guid isPermaLink="true">${SITE.url}${i.path}</guid><pubDate>${date}</pubDate><description>${esc(i.text)}</description></item>`)
  .join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
