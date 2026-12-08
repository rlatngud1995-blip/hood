import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, SiteFooter, SiteHeader } from "../../components/Chrome";
import { UPDATED } from "../../lib/pageplan";
import { SITE } from "../../lib/services";

const url = `${SITE.url}/guide`;
const title = "수리할까 바꿀까? 후드 교체 판단표와 종류별 비교";
const description = "증상으로 수리와 교체를 가르는 표, 다섯 가지 후드 비교, 주문 전에 재야 할 치수 여섯 곳, 헷갈리는 용어를 한 페이지에 모았습니다.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: SITE.name, locale: "ko_KR", type: "article" },
};

const JUDGE = [
  ["바람은 세지만 냄새가 남음", "배기관 이탈·구멍", "관 정비"],
  ["모든 세기에서 약함", "기름 막힘 또는 모터 노후", "세척 후에도 같으면 교체"],
  ["금속 마찰음", "베어링 마모", "부품이 없으면 교체"],
  ["조명만 꺼짐", "전구·소켓", "수리"],
  ["차단기가 떨어짐", "누전", "사용 중지 후 점검"],
  ["꺼져 있을 때 남의 집 냄새", "역류 방지판 불량", "판 교환"],
];

const TYPES = [
  ["슬림형", "상부장 바닥", "수납 유지", "모으는 깊이가 얕음"],
  ["빌트인형", "가구 속", "겉으로 드러나지 않음", "호환 제품이 적음"],
  ["통후드", "상부장 바닥", "구조가 단순함", "몸통이 보임"],
  ["침니형", "벽", "갓이 넓고 깊음", "양옆 수납 감소"],
  ["아일랜드형", "천장", "개방감", "보강과 긴 배기 경로"],
];

const MEASURE = [
  "본체 뒤쪽 몸통의 가로 폭",
  "벽에서 앞 손잡이까지의 깊이",
  "쿡탑 윗면과 후드 아랫면 사이 간격",
  "배기 출구의 지름과 방향",
  "상부장 안쪽 높이, 벽걸이라면 갓 윗면에서 천장까지",
  "콘센트까지 전선이 지나갈 거리",
];

const TERMS = [
  ["풍량", "한 시간에 옮기는 공기의 양입니다. 단위는 ㎥/h 또는 CMH로 적습니다."],
  ["정압", "막힌 길을 뚫고 밀어내는 힘입니다. 관이 길거나 공용 통로를 쓰는 집에서 중요합니다."],
  ["댐퍼", "공기가 거꾸로 들어오지 않게 막는 판입니다. 바람으로 열리는 것과 모터로 여닫는 것이 있습니다."],
  ["플랜지", "본체 출구와 관을 잇는 둥근 테두리 부속입니다."],
  ["포집", "올라오는 연기를 흡입면 안으로 모으는 일입니다. 갓의 폭과 높이가 좌우합니다."],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="av-table">
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c) => <td key={c}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${url}#article`, headline: title, description, url, inLanguage: "ko-KR",
        datePublished: UPDATED, dateModified: UPDATED, mainEntityOfPage: url,
        author: { "@id": `${SITE.url}/#organization` }, publisher: { "@id": `${SITE.url}/#organization` },
        image: `${SITE.url}/12B08037-6AD2-4EF2-AB3F-2F9FAA2EE6A2.png`,
      },
      {
        "@type": "DefinedTermSet", "@id": `${url}#terms`, name: "후드 용어",
        hasDefinedTerm: TERMS.map(([name, text]) => ({ "@type": "DefinedTerm", name, description: text })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "교체 가이드", item: url },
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
          <nav className="av-crumb" aria-label="현재 위치"><Link href="/">홈</Link> / 교체 가이드</nav>
          <h1>후드, 고칠까 바꿀까</h1>
          <p className="av-sub">증상·종류·치수·용어 정리</p>
        </div>
      </div>
      <div className="av-wrap av-body">
        <section className="av-answer">
          <p className="av-leadtext">
            조명이나 역류 방지판처럼 하나만 고장 났다면 수리가 낫습니다. 소리, 흡입력, 스위치 가운데 둘 이상이 함께 나빠졌다면 교체를 먼저 검토하세요.
          </p>
        </section>
        <section><h2>증상으로 판단하기</h2><Table head={["증상", "의심할 곳", "권하는 방향"]} rows={JUDGE} /></section>
        <section><h2>다섯 가지 후드 비교</h2><Table head={["종류", "고정하는 곳", "좋은 점", "감안할 점"]} rows={TYPES} /></section>
        <section><h2>주문 전에 재는 여섯 곳</h2><ol className="av-list">{MEASURE.map((m) => <li key={m}>{m}</li>)}</ol></section>
        <section>
          <h2>용어 풀이</h2>
          <dl className="av-list" style={{ paddingLeft: 0 }}>
            {TERMS.map(([t, d]) => (
              <div key={t} style={{ marginBottom: 12 }}><dt style={{ fontWeight: 800 }}>{t}</dt><dd style={{ margin: 0 }}>{d}</dd></div>
            ))}
          </dl>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
