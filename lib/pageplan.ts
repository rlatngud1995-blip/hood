/* =========================================================
   지역 페이지 구성표
   17개 변형 × 14개 주제를 (a × 주제번호 + b) mod 17 로 배정합니다.
   17이 소수라서 어느 두 페이지를 골라도 같은 카드는 최대 1장만 겹칩니다.
   (시·도 17 + 시·군·구 266 = 283페이지, 최대 289페이지까지 이 성질이 유지됩니다)
========================================================= */
import { regions } from "./regions";
import { FACTS, HOOKS, LOCAL } from "./localdata";
import { TOPICS, type Card } from "./knowledge";

const P = 17;

export type PlanCard = { topic: string; label: string; heading: string; text: string };
export type PlanLink = { href: string; name: string };
export type Plan = {
  path: string;
  regionSlug: string;
  regionName: string;
  name: string; // 정식 이름 (서울특별시 강남구)
  label: string; // 짧은 이름 (강남구, 수원 장안구, 부산 중구)
  keyword: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  fact: string;
  hooked: boolean; // 동네 특징을 제목으로 쓴 페이지
  townLine: string;
  towns: string[];
  lead: PlanCard;
  cards: PlanCard[];
  faqs: PlanCard[];
  children: PlanLink[];
  near: PlanLink[];
  geo?: { lat: number; lng: number };
  index: number;
};

const SHORT: Record<string, string> = {
  서울특별시: "서울", 경기도: "경기", 인천광역시: "인천", 부산광역시: "부산", 대구광역시: "대구",
  대전광역시: "대전", 광주광역시: "광주", 울산광역시: "울산", 세종특별자치시: "세종", 강원특별자치도: "강원",
  충청북도: "충북", 충청남도: "충남", 전북특별자치도: "전북", 전라남도: "전남", 경상북도: "경북",
  경상남도: "경남", 제주특별자치도: "제주",
};
export const shortRegion = (name: string) => SHORT[name] ?? name;

/* 전국에 같은 이름이 둘 이상이면 시·도를 붙여 구분 */
const nameCount = new Map<string, number>();
regions.forEach((r) => r.districts.forEach((d) => nameCount.set(d.name, (nameCount.get(d.name) ?? 0) + 1)));

function districtLabel(regionName: string, name: string) {
  const old = name.match(/^구 (.+) 지역$/);
  if (old) return `${shortRegion(regionName)} 옛 ${old[1]}`;
  const two = name.match(/^(.+)시 (.+구)$/);
  if (two) return `${two[1]} ${two[2]}`;
  if ((nameCount.get(name) ?? 0) > 1 || name === "광주시") return `${shortRegion(regionName)} ${name}`;
  return name;
}

const hasB = (w: string) => {
  const c = w.charCodeAt(w.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0;
};
const wa = (w: string) => w + (hasB(w) ? "과" : "와");
const ro = (w: string) => {
  const j = (w.charCodeAt(w.length - 1) - 0xac00) % 28;
  return w + (j === 0 || j === 8 ? "로" : "으로");
};

const KEYWORDS = ["주방후드 교체", "렌지후드 교체", "후드 교체", "레인지후드 교체", "주방후드 설치", "후황 교체", "렌지후드 설치"];

type Seed = { path: string; region: (typeof regions)[number]; district?: { slug: string; name: string } };
const seeds: Seed[] = [
  ...regions.map((region) => ({ path: `/area/${region.slug}`, region })),
  ...regions.flatMap((region) =>
    region.districts.map((district) => ({ path: `/area/${region.slug}/${district.slug}`, region, district })),
  ),
];
if (seeds.length > P * P) throw new Error("지역 페이지가 289개를 넘었습니다. knowledge.ts 카드를 늘려 주세요.");

const firstSentence = (t: string) => (t.match(/^.+?(?:[.?!])(?=\s|$)/)?.[0] ?? t).trim();

function labelOf(key: string) {
  const [r, d] = key.split("/");
  const region = regions.find((x) => x.slug === r)!;
  return districtLabel(region.name, region.districts.find((x) => x.slug === d)!.name);
}

function townSentence(label: string, t: string[], n: number, i: number) {
  if (t.length < 2) return "";
  const list = t.slice(0, 12);
  const joined = list.join(", ");
  const last = list[list.length - 1];
  const head = list.slice(0, -1).join(", ");
  return [
    `${joined} 어디든 주소만 알려 주세요.`,
    `상담은 ${head} 그리고 ${last}까지 받습니다.`,
    `${joined} 주방을 이 페이지에서 함께 다룹니다.`,
    `${wa(head)} ${last} 쪽 문의도 같은 번호로 연결됩니다.`,
    `읍·면·동 ${n}곳 가운데 ${joined} 등이 여기에 듭니다.`,
    `${ro(`${head}, ${last}`)} 찾아오시는 분께 드리는 안내입니다.`,
    `${label}에서는 ${joined} 순으로 동네를 적어 두었습니다.`,
  ][i % 7];
}

const leadUse = new Map<string, number>();
const usedTail = new Set<string>();

export const plans: Plan[] = seeds.map((s, i) => {
  const a = Math.floor(i / P);
  const b = i % P;
  const all: PlanCard[] = TOPICS.map((t, k) => {
    const c: Card = t.cards[(a * k + b) % P];
    return { topic: t.key, label: t.label, heading: c[0], text: c[1] };
  });

  /* 제목이 될 대표 카드: 지금까지 가장 덜 쓰인 카드 */
  const urban = s.district?.name.endsWith("구");
  const rural = s.district?.name.endsWith("군");
  const odd = (h: string) =>
    (urban && /농가|펜션|세컨드|나무 주택|한옥/.test(h)) || (rural && /아파트|빌라|원룸|사무실|거실과 붙은/.test(h));
  const order = all.map((_, k) => (k + i) % all.length).filter((k) => !odd(all[k].heading));
  let leadAt = order[0];
  for (const k of order) if ((leadUse.get(all[k].heading) ?? 0) < (leadUse.get(all[leadAt].heading) ?? 0)) leadAt = k;
  const lead = all[leadAt];
  const key = s.path.replace("/area/", "");
  const hook: string | undefined = HOOKS[key];
  const used = leadUse.get(lead.heading) ?? 0;
  if (!hook) leadUse.set(lead.heading, used + 1);

  const rest = hook ? all : all.filter((c) => c !== lead);
  /* 질문형 카드는 FAQ 자리로 */
  const isFaq = (c: PlanCard) => c.topic === "cost" || c.topic === "day" || c.topic === "case";
  const body = rest.filter((c) => !isFaq(c));
  const turn = i % body.length;
  const cards = [...body.slice(turn), ...body.slice(0, turn)];
  const faqs = rest.filter(isFaq);

  const local = s.district ? LOCAL[key] : undefined;
  const label = s.district ? districtLabel(s.region.name, s.district.name) : shortRegion(s.region.name);
  /* 중구·남구처럼 이름이 같은 구끼리는 표현도 겹치지 않게 */
  const tail = label.split(" ").pop();
  let kw = (i * 3 + a) % KEYWORDS.length;
  for (let n = 0; n < KEYWORDS.length && usedTail.has(`${tail} ${KEYWORDS[kw]}`); n += 1) kw = (kw + 1) % KEYWORDS.length;
  const keyword = KEYWORDS[kw];
  usedTail.add(`${tail} ${keyword}`);

  /* 구가 있는 시(수원시 등)는 동 이름 대신 구 페이지로 연결 */
  const subs = s.district ? s.region.districts.filter((d) => d.slug.startsWith(`${s.district!.slug}-`)) : [];
  const childList = s.district ? subs : s.region.districts;
  const children = childList.map((d) => ({
    href: `/area/${s.region.slug}/${d.slug}`,
    name: districtLabel(s.region.name, d.name),
  }));
  const towns = subs.length || !local ? [] : local.towns;
  const near = (local?.near ?? []).map((k) => ({ href: `/area/${k}`, name: labelOf(k) }));

  /* 제목: 시작하는 말이 겹치지 않게 세 가지 짜임 */
  const subject = hook ?? lead.heading;
  const q = subject.endsWith("?");
  const pair = towns.filter((t) => t.length <= 5 && !/[\d·]/.test(t)).slice(0, 2);
  const shape = used > 0 ? 1 + (i % 2) : [0, 0, 1, 2][i % 4];
  let title: string;
  if (shape === 2 && pair.length === 2 && !hook) title = `${pair.join("·")} ${subject}${q ? "" : ","} ${label} ${keyword}`;
  else if (shape === 0) title = `${subject}${q ? "" : " |"} ${label} ${keyword}`;
  else title = `${label} ${keyword}, ${subject}`;

  const fact = FACTS[key];
  const first = firstSentence(lead.text);
  const description = hook ? `${label} ${keyword}, ${hook}. ${fact}` : [
    `${fact} ${label} ${keyword} 안내. ${first}`,
    `${first} ${fact} ${label} ${keyword} 상담.`,
    `${label} ${keyword} 안내. ${first} ${fact}`,
  ][i % 3];

  return {
    path: s.path,
    regionSlug: s.region.slug,
    regionName: s.region.name,
    name: s.district ? `${s.region.name} ${s.district.name.replace(/^구 (.+) 지역$/, "옛 $1")}` : s.region.name,
    label,
    keyword,
    title,
    description,
    h1: `${label} ${keyword}`,
    sub: subject,
    hooked: Boolean(hook),
    fact,
    townLine: townSentence(label, towns, local?.n ?? 0, i),
    towns,
    lead,
    cards,
    faqs,
    children,
    near,
    geo: local && { lat: local.lat, lng: local.lng },
    index: i,
  };
});

const byPath = new Map(plans.map((p) => [p.path, p]));
export const getPlan = (path: string) => byPath.get(path);

/* 내용이 실제로 바뀐 날에만 고쳐 주세요 (사이트맵·RSS·구조화 데이터 공용) */
export const UPDATED = "2026-12-08";
