import Link from "next/link";
import { SITE } from "../lib/services";

/* 업체 정보: 모든 하위 페이지의 구조화 데이터가 이 @id 를 가리킵니다 */
const ORG = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phone,
      logo: `${SITE.url}/8F94A388-C771-48E9-9129-4755DEC71A8B.png`,
      areaServed: { "@type": "Country", name: "대한민국" },
      knowsAbout: ["주방후드 교체", "렌지후드", "침니후드", "아일랜드후드", "주방 배기덕트"],
      contactPoint: { "@type": "ContactPoint", telephone: "+82-10-9413-4686", contactType: "customer service", areaServed: "KR", availableLanguage: "ko" },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "ko-KR", publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

/* 하위 페이지 공통 머리글·바닥글 */
export function SiteHeader() {
  return (
    <header className="av-header">
      <JsonLd data={ORG} />
      <div className="av-wrap av-header-in">
        <Link href="/" className="av-logo">후드의정석</Link>
        <nav className="av-nav" aria-label="주요 메뉴">
          <Link href="/services/kitchen-hood">주방후드</Link>
          <Link href="/guide">교체 가이드</Link>
          <Link href="/area">지역</Link>
        </nav>
        <a href={SITE.phoneHref} className="av-tel">{SITE.phone}</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="av-footer">
      <div className="av-wrap">
        <strong>후드의정석</strong>
        <p>
          <Link href="/services/kitchen-hood">주방후드</Link>
          <Link href="/services/chimney-hood">침니후드</Link>
          <Link href="/services/island-hood">아일랜드후드</Link>
          <Link href="/guide">교체 가이드</Link>
          <Link href="/area">전국 지역</Link>
        </p>
        <p>상담 <a href={SITE.phoneHref}>{SITE.phone}</a></p>
      </div>
      <a href={SITE.phoneHref} className="av-callbar">전화상담 {SITE.phone}</a>
    </footer>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
