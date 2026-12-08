import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "../lib/services";
import { UPDATED, shortRegion, type Plan } from "../lib/pageplan";
import { photoFor } from "../lib/photos";
import { JsonLd, SiteFooter, SiteHeader } from "./Chrome";

export function areaMetadata(p: Plan): Metadata {
  const url = `${SITE.url}${p.path}`;
  const photo = photoFor(p.lead.topic, p.index);
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      siteName: SITE.name,
      locale: "ko_KR",
      type: "website",
      images: [{ url: photo.src, width: 1774, height: 887, alt: photo.alt }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [photo.src] },
  };
}

export default function AreaView({ p }: { p: Plan }) {
  const url = `${SITE.url}${p.path}`;
  const isRegion = p.path.split("/").length === 3;
  const photo = photoFor(p.lead.topic, p.index);
  const crumbs = [
    { name: "홈", item: SITE.url },
    { name: "전국 지역", item: `${SITE.url}/area` },
    { name: p.regionName, item: `${SITE.url}/area/${p.regionSlug}` },
    ...(isRegion ? [] : [{ name: p.label, item: url }]),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: p.title,
        description: p.description,
        inLanguage: "ko-KR",
        dateModified: UPDATED,
        isPartOf: { "@id": `${SITE.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": `${url}#service` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE.url}${photo.src}`, caption: photo.alt },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".av-answer"] },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.h1,
        serviceType: "주방후드 교체",
        url,
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: {
          "@type": "AdministrativeArea",
          name: p.name,
          ...(p.geo && { geo: { "@type": "GeoCoordinates", latitude: p.geo.lat, longitude: p.geo.lng } }),
          ...(p.towns.length > 0 && { containsPlace: p.towns.map((t) => ({ "@type": "Place", name: `${p.label} ${t}` })) }),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: p.faqs.map((f) => ({
          "@type": "Question",
          name: f.heading,
          acceptedAnswer: { "@type": "Answer", text: f.text },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
      },
    ],
  };

  return (
    <main className="av">
      <JsonLd data={schema} />
      <SiteHeader />

      <div className="av-hero">
        <div className="av-wrap">
          <nav className="av-crumb" aria-label="현재 위치">
            <Link href="/">홈</Link> / <Link href="/area">전국 지역</Link>
            {!isRegion && (
              <>
                {" "}/ <Link href={`/area/${p.regionSlug}`}>{p.regionName}</Link>
              </>
            )}
          </nav>
          <h1>{p.h1}</h1>
          <p className="av-sub">{p.sub}</p>
        </div>
      </div>

      <div className="av-wrap av-body">
        <section className="av-answer">
          <p className="av-leadtext">{p.hooked ? p.fact : p.lead.text}</p>
        </section>

        {(!p.hooked || p.townLine) && (
          <section className="av-local">
            <h2>{p.label} 동네 이야기</h2>
            {!p.hooked && <p>{p.fact}</p>}
            {p.townLine && <p>{p.townLine}</p>}
          </section>
        )}

        {p.children.length > 0 && (
          <section>
            <h2>{p.label} 안에서 고르기</h2>
            <ul className="av-links">
              {p.children.map((c) => (
                <li key={c.href}><Link href={c.href}>{c.name}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <figure className="av-photo">
          <Image src={photo.src} alt={photo.alt} width={1774} height={887} sizes="(max-width: 860px) 100vw, 820px" />
          <figcaption>{photo.caption}</figcaption>
        </figure>

        {p.cards.map((c) => (
          <section key={c.heading}>
            <h2>{c.heading}</h2>
            <p>{c.text}</p>
          </section>
        ))}

        <section className="av-faq" aria-label="자주 묻는 질문">
          {p.faqs.map((f) => (
            <div key={f.heading}>
              <h2>{f.heading}</h2>
              <p>{f.text}</p>
            </div>
          ))}
        </section>

        {p.near.length > 0 && (
          <section>
            <h2>{p.label} 이웃 지역</h2>
            <ul className="av-links">
              {p.near.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.name}</Link></li>
              ))}
              <li><Link href={`/area/${p.regionSlug}`}>{shortRegion(p.regionName)} 전체</Link></li>
            </ul>
          </section>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
