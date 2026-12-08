import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, SiteFooter, SiteHeader } from "../../components/Chrome";
import { UPDATED, getPlan } from "../../lib/pageplan";
import { getAllDistricts, regions } from "../../lib/regions";
import { SITE } from "../../lib/services";

const url = `${SITE.url}/area`;
const total = getAllDistricts().length;
const title = `전국 후드 교체 지역 찾기, 17개 시·도 ${total}개 시·군·구`;
const description = `서울부터 제주까지 시·군·구 ${total}곳의 페이지를 한눈에 모았습니다. 사는 곳을 누르면 동네 주거 특징과 후드 교체 전에 볼 내용이 나옵니다.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: SITE.name, locale: "ko_KR", type: "website" },
};

export default function AreaIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "ko-KR",
        dateModified: UPDATED, isPartOf: { "@id": `${SITE.url}/#website` },
        mainEntity: {
          "@type": "ItemList", numberOfItems: regions.length,
          itemListElement: regions.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: `${url}/${r.slug}` })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "전국 지역", item: url },
        ],
      },
    ],
  };
  return (
    <main className="av">
      <JsonLd data={schema} />
      <SiteHeader />
      <div className="av-hero">
        <div className="av-wrap">
          <nav className="av-crumb" aria-label="현재 위치"><Link href="/">홈</Link> / 전국 지역</nav>
          <h1>우리 동네 후드 교체</h1>
          <p className="av-sub">시·도를 고르고 시·군·구로 들어가세요</p>
        </div>
      </div>
      <div className="av-wrap av-body">
        <section className="av-answer">
          <p className="av-leadtext">섬이나 산간처럼 이동에 시간이 걸리는 곳은 방문할 수 있는 날을 전화로 먼저 맞춥니다.</p>
        </section>
        {regions.map((r) => (
          <section key={r.slug}>
            <h2><Link href={`/area/${r.slug}`}>{r.name}</Link></h2>
            <ul className="av-links">
              {[...(getPlan(`/area/${r.slug}`)?.children ?? [])].sort((a, b) => (a.name < b.name ? -1 : 1)).map((c) => (
                <li key={c.href}><Link href={c.href}>{c.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
