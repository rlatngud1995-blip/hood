import { plans } from "../../lib/pageplan";
import { servicePages } from "../../lib/servicepages";
import { SITE } from "../../lib/services";

export const dynamic = "force-static";

/* AI 검색이 사이트를 빠르게 이해하도록 돕는 요약 */
export function GET() {
  const regions = plans.filter((p) => p.path.split("/").length === 3);
  const body = `# ${SITE.name}

> 가정용 주방후드(렌지후드·후황), 침니후드, 아일랜드후드 교체를 상담하는 업체입니다. 상담 지역은 전국이며 전화는 ${SITE.phone}입니다.

- 홈페이지: ${SITE.url}
- 다루는 제품: 슬림형, 슬라이드형, 빌트인형, 통후드, 침니형, 아일랜드형
- 상담 때 필요한 것: 후드 정면 사진, 모델명 라벨, 가로 폭, 설치 지역
- 홈페이지 쿠폰: 후드 교체 시공비 10,000원 할인 (상담할 때 말씀)

## 종류별 안내
${servicePages.map((s) => `- [${s.name}](${SITE.url}/services/${s.slug}): ${s.description}`).join("\n")}

## 판단 자료
- [후드 교체 가이드](${SITE.url}/guide): 증상별 수리·교체 판단표, 다섯 종류 비교, 치수 재는 곳, 용어 풀이

## 지역
${regions.map((p) => `- [${p.regionName}](${SITE.url}${p.path}): ${p.fact}`).join("\n")}

## 자주 묻는 질문
${servicePages.flatMap((s) => s.faqs).map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
