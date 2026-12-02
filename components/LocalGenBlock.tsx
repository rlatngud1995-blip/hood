import type { LocalGen } from "../lib/localgen";

/* 지역 페이지 고유 안내 블록 (lib/localgen.ts) */
const wrap: React.CSSProperties = { maxWidth: 1100, margin: "0 auto", padding: "40px 20px 8px", color: "#1b1f24" };
const card: React.CSSProperties = { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: "24px 22px", marginTop: 14 };
const h2: React.CSSProperties = { margin: "0 0 12px", fontSize: 22, letterSpacing: -0.6, fontWeight: 800 };
const p: React.CSSProperties = { margin: "0 0 10px", lineHeight: 1.85, fontSize: 15, color: "#3f4650" };

export default function LocalGenBlock({ c }: { c: LocalGen }) {
  return (
    <section style={wrap} aria-label={c.heading}>
      <div style={card}>
        <h2 style={h2}>{c.heading}</h2>
        <p style={p}>{c.lead}</p>
        {c.paras.map((t) => (
          <p key={t} style={p}>
            {t}
          </p>
        ))}
      </div>
      <div style={card}>
        <h2 style={h2}>한눈에 보기</h2>
        <dl style={{ margin: 0 }}>
          {c.summary.map((it) => (
            <div key={it.k} style={{ borderTop: "1px solid #eef0f3", padding: "10px 0" }}>
              <dt style={{ fontWeight: 800, fontSize: 14 }}>{it.k}</dt>
              <dd style={{ ...p, margin: "4px 0 0" }}>{it.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div style={card}>
        <h2 style={h2}>{c.faqTitle}</h2>
        {c.faq.map((f) => (
          <details key={f.q} style={{ borderTop: "1px solid #eef0f3", padding: "12px 0" }}>
            <summary style={{ fontWeight: 800, cursor: "pointer" }}>{f.q}</summary>
            <p style={{ ...p, margin: "8px 0 0" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
