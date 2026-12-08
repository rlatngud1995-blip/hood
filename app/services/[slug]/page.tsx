import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, SiteFooter, SiteHeader } from "../../../components/Chrome";
import { UPDATED } from "../../../lib/pageplan";
import { getServicePage, servicePages } from "../../../lib/servicepages";
import { SITE } from "../../../lib/services";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return { robots: { index: false, follow: false } };
  const url = `${SITE.url}/services/${slug}`;
  const images = [{ url: s.photos[0].src, width: 1774, height: 887, alt: s.photos[0].alt }];
  return {
    title: { absolute: s.title },
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.description, url, siteName: SITE.name, locale: "ko_KR", type: "website", images },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [s.photos[0].src] },
  };
}

export default async function ServicePageView({ params }: PageProps) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();
  const url = `${SITE.url}/services/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name: s.title, description: s.description, inLanguage: "ko-KR",
        dateModified: UPDATED, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${url}#service` },
      },
      {
        "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.name, description: s.description, url,
        image: s.photos.map((p) => `${SITE.url}${p.src}`),
        provider: { "@id": `${SITE.url}/#organization` }, areaServed: { "@type": "Country", name: "대한민국" },
      },
      {
        "@type": "FAQPage", "@id": `${url}#faq`,
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE.url },
          { "@type": "ListItem", position: 2, name: s.name, item: url },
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
          <nav className="av-crumb" aria-label="현재 위치"><Link href="/">홈</Link> / {s.name}</nav>
          <h1>{s.h1}</h1>
          <p className="av-sub">{s.sub}</p>
        </div>
      </div>
      <div className="av-wrap av-body">
        <section className="av-answer"><p className="av-leadtext">{s.lead}</p></section>
        {s.photos.map((p) => (
          <figure key={p.src} className="av-photo">
            <Image src={p.src} alt={p.alt} width={1774} height={887} sizes="(max-width: 860px) 100vw, 820px" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
        {s.sections.map((x) => (
          <section key={x.h}>
            <h2>{x.h}</h2>
            {x.p && <p>{x.p}</p>}
            {x.list && <ul className="av-list">{x.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <section className="av-faq" aria-label="자주 묻는 질문">
          {s.faqs.map((f) => (
            <div key={f.q}><h2>{f.q}</h2><p>{f.a}</p></div>
          ))}
        </section>
        <section>
          <ul className="av-links">
            {servicePages.filter((o) => o.slug !== slug).map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`}>{o.name}</Link></li>
            ))}
            <li><Link href="/guide">후드 비교표</Link></li>
            <li><Link href="/area">우리 동네 찾기</Link></li>
          </ul>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
