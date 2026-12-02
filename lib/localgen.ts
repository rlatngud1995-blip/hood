/* =====================================
   지역 페이지 고유 문구 생성기 (2026-12)
   - 같은 지역·서비스면 항상 같은 결과
   - 시·도 특징 × 시·군·구 유형 × 서비스 관점을 조합해
     제목·설명·본문·FAQ가 페이지마다 다르게 나옵니다.
===================================== */

export type Angle = { focus: string[]; prep: string[]; risk: string[]; result: string[]; sites: string[] };
export type Faq = { q: string; a: string };
export type LocalGen = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  paras: string[];
  summary: { k: string; v: string }[];
  faqTitle: string;
  faq: Faq[];
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
const one = <T,>(arr: readonly T[], seed: number) => arr[seed % arr.length];
function hasB(w: string) {
  const c = w.charCodeAt(w.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0;
}
export const eul = (w: string) => w + (hasB(w) ? "을" : "를");
export const iga = (w: string) => w + (hasB(w) ? "이" : "가");
export const eun = (w: string) => w + (hasB(w) ? "은" : "는");

type Cx = { d: string; r: string; svc: string; focus: string; prep: string; site: string };

/* 시·도별 특징 (주거 형태·기후) */
const REGION_TRAITS: [RegExp, ((x: Cx) => string)[]][] = [
  [/서울/, [
    (x) => `${x.d}처럼 서울 도심은 아파트와 다세대·오피스텔이 촘촘히 붙어 있어, 주차와 엘리베이터 사용 시간을 미리 맞춰야 작업이 수월합니다.`,
    (x) => `서울 ${x.d}는 같은 구 안에서도 재건축 신축과 30년 넘은 구축이 섞여 있어, ${x.site} 상태가 집마다 크게 다릅니다.`,
    (x) => `${x.d} 일대는 관리사무소 공사 신고 규정이 있는 단지가 많아, ${x.svc} 날짜를 잡기 전에 확인해 두시면 좋습니다.`,
  ]],
  [/경기/, [
    (x) => `${x.d}는 신도시 대단지와 원도심 주택이 함께 있어, 같은 ${x.svc}라도 현장 조건이 크게 갈립니다.`,
    (x) => `경기 ${x.d}처럼 생활권이 넓은 곳은 이동 동선을 묶어 일정을 잡으면 방문이 빨라집니다.`,
    (x) => `${x.d} 신축 단지는 같은 평형이면 구조가 거의 같아, ${x.focus}를 한 번 확인하면 이웃 세대에도 그대로 적용됩니다.`.replace(`${x.focus}를`, eul(x.focus)),
  ]],
  [/인천/, [
    (x) => `인천 ${x.d}는 송도·청라 같은 신도시와 원도심이 함께 있고, 바다와 가까운 곳은 습기 영향도 받습니다.`,
    (x) => `${x.d}처럼 해안과 가까운 지역은 ${x.site} 쪽 습기와 부식을 함께 살펴봅니다.`,
  ]],
  [/부산|울산|경남|경상남/, [
    (x) => `${x.d}는 바닷바람과 습기의 영향을 받는 곳이 많아, ${x.svc} 때 부식과 결로 흔적을 함께 봅니다.`,
    (x) => `${x.d}처럼 경사진 동네가 많은 곳은 자재 운반 동선과 차량을 세울 자리부터 확인합니다.`,
  ]],
  [/대구|경북|경상북/, [
    (x) => `${x.d}는 여름이 덥고 겨울이 건조한 편이라, 계절에 따라 ${x.site} 상태가 달라지는 경우가 많습니다.`,
    (x) => `${x.d}는 1990년대 대단지와 신규 택지 아파트가 함께 있어 연식에 맞춰 방법을 고릅니다.`,
  ]],
  [/대전|세종|충남|충청남|충북|충청북/, [
    (x) => `${x.d}는 신도시·혁신도시 신축 단지와 오래된 읍·면 주택이 함께 있어, 현장마다 ${x.focus}부터 확인합니다.`,
    (x) => `충청권 ${x.d}는 겨울 기온이 낮은 편이라 배관·단열 상태를 함께 살펴보는 경우가 많습니다.`,
  ]],
  [/광주|전남|전라남|전북|전라북/, [
    (x) => `${x.d}는 신규 택지 아파트와 오래된 주택가가 함께 있어, ${x.site} 상태를 사진으로 먼저 보고 방법을 정합니다.`,
    (x) => `호남권 ${x.d}는 여름 습도가 높은 편이라 습기와 곰팡이 흔적을 함께 확인합니다.`,
  ]],
  [/강원/, [
    (x) => `${x.d}는 겨울이 길고 추워 동파·결로와 관련된 상담이 많은 편입니다.`,
    (x) => `강원 ${x.d}는 펜션·전원주택이 많아 이동 거리를 감안해 일정을 묶어 잡습니다.`,
  ]],
  [/제주/, [
    (x) => `${x.d}는 바람과 습기가 강해 ${x.site} 쪽 부식 상태를 꼭 함께 봅니다.`,
    (x) => `제주 ${x.d}는 타운하우스·전원주택이 많아 집마다 구조가 달라 사진 상담이 특히 중요합니다.`,
  ]],
];

/* 시·군·구 유형별 문장 */
const KIND_TRAITS: Record<"gu" | "si" | "gun", ((x: Cx) => string)[]> = {
  gu: [
    (x) => `${x.d} 같은 도심 구는 주차가 까다로운 골목이 많아, 방문 전에 주차 가능 여부를 알려 주시면 일정이 빨라집니다.`,
    (x) => `${x.d}에서는 아파트와 상가주택, 빌라가 한 블록에 섞여 있는 경우가 많아 건물 유형부터 여쭙니다.`,
    (x) => `${x.d}처럼 세대가 밀집한 곳은 아래층·옆집 영향까지 함께 생각해 작업 순서를 정합니다.`,
  ],
  si: [
    (x) => `${x.d}는 시내 아파트 단지와 외곽 읍·면 주택의 조건이 달라, 주소를 동·읍·면까지 알려 주시면 판단이 빠릅니다.`,
    (x) => `${x.d}처럼 생활권이 넓은 곳은 같은 날 가까운 현장과 묶어 방문하는 경우가 많습니다.`,
    (x) => `${x.d} 시내는 신축과 구축이 섞여 있어, 건물 연식을 알려 주시면 필요한 확인 항목을 줄일 수 있습니다.`,
  ],
  gun: [
    (x) => `${x.d}는 단독주택·전원주택 비중이 높아 집마다 구조가 제각각이라 사진 상담을 먼저 합니다.`,
    (x) => `${x.d} 같은 군 지역은 이동 거리가 있어 가능한 날짜를 두세 개 받아 가장 빠른 날로 맞춥니다.`,
    (x) => `${x.d}는 오래 비워 두는 집이나 세컨드하우스도 많아, ${x.svc} 후 관리 방법까지 함께 안내합니다.`,
  ],
};

const DUP = new Set(["중구", "동구", "서구", "남구", "북구", "강서구", "고성군"]);

export function localGen(opts: {
  brand: string;
  phone: string;
  service: string;
  angle: Angle;
  region: string; // 시·도 (예: "서울", "경기도", "충청남도")
  district: string; // 시·군·구
  key?: string;
}): LocalGen {
  const { brand, phone, service, angle: A, region, district } = opts;
  const k = opts.key ?? `${region}/${district}/${service}`;
  const s1 = hash(k);
  const s2 = hash(`${k}#v2`);
  const s3 = hash(`${service}~${district}~${region}`);
  const SHORT: Record<string, string> = { 충청남: "충남", 충청북: "충북", 전라남: "전남", 전라북: "전북", 경상남: "경남", 경상북: "경북" };
  const r0 = region.replace(/특별자치시|특별자치도|특별시|광역시|도$/, "");
  const r = SHORT[r0] ?? r0;
  const label = DUP.has(district) ? `${r} ${district}` : district;
  const x: Cx = {
    d: district,
    r,
    svc: service,
    focus: one(A.focus, s3),
    prep: one(A.prep, s3 >>> 2),
    site: one(A.sites, s3 >>> 4),
  };
  const risk = one(A.risk, s3 >>> 6);
  const result = one(A.result, s3 >>> 8);

  const regionList = REGION_TRAITS.find(([re]) => re.test(region))?.[1] ?? REGION_TRAITS[1][1];
  const kind = district.endsWith("군") ? "gun" : district.endsWith("구") ? "gu" : "si";
  const paras = [one(regionList, s2 >>> 3)(x), one(KIND_TRAITS[kind], s2 >>> 6)(x)];

  const lead = one(
    [
      `${district}에서 ${eul(service)} 알아보신다면 ${x.focus}부터 확인하는 것이 순서입니다. ${x.prep} 사진을 보내 주시면 방문 전에 범위를 먼저 정리해 드립니다.`,
      `${label} ${service} 상담에서 가장 많이 겪는 일은 ${risk}입니다. 그래서 ${brand}는 ${eul(x.focus)} 먼저 확인하고 시작합니다.`,
      `${r} ${district} 전 지역에서 ${service} 상담을 진행합니다. 대부분 ${x.prep} 사진만으로도 가능 여부와 예상 작업을 먼저 안내할 수 있습니다.`,
      `${district} ${x.site} 현장은 집마다 조건이 달라, ${brand}는 ${eul(x.focus)} 기준으로 방법을 정해 ${result} 마무리합니다.`,
    ],
    s1 >>> 2,
  );

  const qa = (pairs: [string, string][], kk: number): Faq => {
    const [q, a] = one(pairs, (s3 >>> kk) + kk);
    return { q, a };
  };
  const faq: Faq[] = [
    qa([
      [`${district} 어디까지 방문하나요?`, `${r} ${district} 전 지역을 방문합니다. 동·읍·면까지 알려 주시면 가까운 일정과 묶어 날짜를 안내해 드립니다.`],
      [`${label}도 ${service} 출장이 되나요?`, `네, ${district} 전 지역 출장 상담이 가능합니다. 주소와 ${x.prep} 사진을 먼저 보내 주시면 빠르게 확인해 드립니다.`],
      [`${district}에서 ${service} 당일 상담도 되나요?`, `상담은 바로 가능하고, 방문 일정은 이동 거리와 앞선 예약에 따라 정해집니다. 급한 경우 따로 말씀해 주세요.`],
    ], 1),
    qa([
      [`${district} ${service} 비용은 어떻게 정해지나요?`, `${x.focus}, 작업 범위, 자재나 제품 선택에 따라 달라집니다. 사진으로 예상 범위를 먼저 알려 드리고, 현장에서 달라지는 부분은 작업 전에 확인받습니다.`],
      [`${service} 견적은 어떻게 받나요?`, `${x.prep} 사진과 주소를 문자로 보내 주시면 가능 여부와 예상 작업을 먼저 안내합니다.`],
    ], 3),
    qa([
      [`${risk.replace(/ 경우$/, "")} 경우엔 어떻게 하나요?`, `${district} 현장에서도 종종 있는 일입니다. 작업 전에 상태를 확인하고, 다른 방법이 필요하면 미리 설명드린 뒤 진행합니다.`],
      [`${x.site}도 함께 봐 주시나요?`, `네, ${service} 때 ${x.site} 상태를 함께 확인하고 필요한 부분을 말씀드립니다.`],
    ], 5),
  ];

  const T = [
    () => `${label} ${service} 출장 상담 | ${brand}`,
    () => `${r} ${district} ${service}, ${x.focus} 확인부터 | ${brand}`,
    () => `${label} ${service} 비용·순서 안내 - ${brand}`,
    () => `${brand} ${label} ${service} 전문`,
    () => `${label} ${service} 사진 견적·방문 | ${brand}`,
    () => `${r} ${district} ${service} 상담 - ${brand}`,
  ];
  const D = [
    () => `${r} ${district} ${service} 상담. ${x.focus}부터 확인하고 ${result} 마무리합니다. ${x.prep} 사진으로 빠른 견적, ${phone}`,
    () => `${district}에서 ${eul(service)} 찾는다면 ${brand}. ${risk}가 흔한 실수라 미리 확인합니다. 상담 ${phone}`,
    () => `${label} ${service}, ${x.site} 상태까지 함께 봅니다. 사진 한 장으로 가능 여부 안내. ${brand} ${phone}`,
    () => `${brand} ${r} ${district} ${service} — 방문 전 사진 상담, 작업 범위와 비용을 먼저 설명드립니다. ${phone}`,
  ];

  return {
    title: one(T, s2 >>> 1)(),
    description: one(D, s2 >>> 5)().slice(0, 155),
    heading: one([`${district} ${service} 현장 안내`, `${district} ${service}, 먼저 확인하는 것`, `${district}에서 ${service} 하기 전에`], s2 >>> 7),
    lead,
    paras,
    summary: [
      { k: "방문 지역", v: `${r} ${district} 전 지역` },
      { k: "먼저 확인할 것", v: x.focus },
      { k: "준비하면 좋은 것", v: `${x.prep} 사진` },
      { k: "흔한 실수", v: risk },
    ],
    faqTitle: one([`${district} ${service} 자주 묻는 질문`, `${district}에서 많이 묻는 것`, `${label} ${service} Q&A`], s2 >>> 9),
    faq,
  };
}
