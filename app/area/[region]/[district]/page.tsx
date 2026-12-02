import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getAllDistricts,
  getDistrict,
  getRegion,
} from "../../../../lib/regions";

import { SITE } from "../../../../lib/services";
import { localGen, type Angle } from "../../../../lib/localgen";
import LocalGenBlock from "../../../../components/LocalGenBlock";

const HOOD_ANGLE: Angle = {
  focus: ["기존 후드 가로 폭과 모델명", "배기덕트 연결 상태", "상부장 구조와 고정 방식", "후드 형태(슬림·빌트인·침니·아일랜드)"],
  prep: ["후드 정면", "후드 아래 쿡탑과 상부장", "제품 옆면 모델명 라벨", "덕트 연결부"],
  risk: ["쿡탑보다 좁은 후드를 달아 가장자리 연기를 놓치는 경우", "찢어진 덕트를 그대로 두어 새 후드도 흡입력이 약한 경우", "상부장 폭과 맞지 않는 제품을 먼저 사 오는 경우"],
  result: ["흡입력이 살아난 새 후드로", "조용한 새 후드로", "덕트까지 정리된 상태로"],
  sites: ["배기덕트", "상부장", "역류 방지 댐퍼", "후드 필터"],
};

function hoodGen(regionName: string, districtName: string, key: string) {
  return localGen({ brand: SITE.name, phone: SITE.phone, service: "주방후드 교체", angle: HOOD_ANGLE, region: regionName, district: districtName, key });
}

type PageProps = {
  params: Promise<{
    region: string;
    district: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDistricts().map((item) => ({
    region: item.regionSlug,
    district: item.districtSlug,
  }));
}

/* =========================================================
   이미지
========================================================= */

const CASE_IMAGES = [
  {
    src: "/ECAD3A3D-6C53-43BF-A443-01A321496AE2.png",
    alt: "주방후드 교체 참고 사례",
    caption: "주방후드 교체 참고 이미지",
  },
  {
    src: "/12B08037-6AD2-4EF2-AB3F-2F9FAA2EE6A2.png",
    alt: "가정용 주방후드 교체 참고 이미지",
    caption: "가정용 주방후드 교체 참고 이미지",
  },
  {
    src: "/310B47AA-B344-4A17-9160-AC277DBF595E.png",
    alt: "아일랜드후드 교체 참고 이미지",
    caption: "아일랜드후드 교체 참고 이미지",
  },
  {
    src: "/10D74E67-C29E-41AD-85D7-64D8092D6C4D.png",
    alt: "침니후드 교체 참고 이미지",
    caption: "침니후드 교체 참고 이미지",
  },
] as const;

/* =========================================================
   고정 랜덤
========================================================= */

function hashString(value: string) {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  return hash;
}

function pick<T>(
  items: readonly T[],
  seed: number,
  offset = 0
): T {
  return items[(seed + offset) % items.length];
}

function rotate<T>(
  items: readonly T[],
  amount: number
): T[] {
  if (!items.length) return [];

  const index = amount % items.length;

  return [
    ...items.slice(index),
    ...items.slice(0, index),
  ];
}

/* =========================================================
   SEO TITLE

   구조 자체를 여러 방식으로 생성
========================================================= */

const TITLE_STARTS = [
  (name: string) => `${name} 주방후드 교체`,
  (name: string) => `${name} 렌지후드 교체`,
  (name: string) => `${name} 후드 교체`,
  (name: string) => `${name} 주방 후드 교체`,
  (name: string) => `${name} 후황·렌지후드 교체`,
  (name: string) => `${name} 가정용 후드 교체`,
  (name: string) => `${name} 주방 환기후드 교체`,
  (name: string) => `${name} 렌지후드·후황 교체`,
];

const TITLE_ENDS = [
  "렌지후드·후황 상담",
  "빌트인·슬림후드 안내",
  "침니·아일랜드후드 상담",
  "가정용 후드 설치 상담",
  "주방후드 전문 상담",
  "후드 종류별 교체 안내",
  "기존 후드 교체 상담",
  "빌트인·통후드 교체",
  "후드 설치조건 확인",
  "주방 환기후드 상담",
  "렌지후드 설치 안내",
  "후황·빌트인후드 상담",
];

function buildTitle(
  name: string,
  seed: number
) {
  const start =
    pick(TITLE_STARTS, seed, 1)(name);

  const end =
    pick(TITLE_ENDS, seed, 7);

  return `${start} | ${end}`;
}

/* =========================================================
   H1

   검색결과 title과 페이지 H1도 똑같이 복붙하지 않음
========================================================= */

const H1_TEMPLATES = [
  (name: string) =>
    `${name} 주방후드 교체`,

  (name: string) =>
    `${name} 렌지후드 교체 상담`,

  (name: string) =>
    `${name} 후드 교체 안내`,

  (name: string) =>
    `${name} 주방 환기후드 교체`,

  (name: string) =>
    `${name} 후황·주방후드 교체`,

  (name: string) =>
    `${name} 가정용 후드 교체`,

  (name: string) =>
    `${name} 렌지후드·주방후드 교체`,

  (name: string) =>
    `${name} 오래된 후드 교체`,

  (name: string) =>
    `${name} 주방후드 교체 상담`,

  (name: string) =>
    `${name} 후드 교체 전문 상담`,
];

/* =========================================================
   HERO 보조문구
========================================================= */

const HERO_SUBTITLES = [
  "렌지후드 · 후황 · 빌트인후드 교체",
  "주방후드 · 슬림후드 · 통후드 교체",
  "렌지후드 · 침니후드 · 아일랜드후드",
  "기존 후드 철거부터 새 제품 설치 상담까지",
  "후드 규격 · 배기덕트 · 설치구조 확인",
  "가정용 주방후드 교체 상담",
];

/* =========================================================
   DESCRIPTION
========================================================= */

const DESCRIPTION_STARTS = [
  (name: string) =>
    `${name} 주방후드 교체 상담.`,

  (name: string) =>
    `${name} 렌지후드 교체 안내.`,

  (name: string) =>
    `${name} 후드 교체가 필요하다면 확인해 보세요.`,

  (name: string) =>
    `${name} 가정용 주방후드 교체 안내.`,

  (name: string) =>
    `${name} 렌지후드·후황 교체 상담.`,

  (name: string) =>
    `${name} 주방 환기후드 교체 상담.`,
];

const DESCRIPTION_ENDS = [
  "기존 제품 모델명과 가로 폭, 배기덕트와 설치 구조를 확인합니다.",
  "슬림·빌트인·통후드부터 침니·아일랜드후드까지 설치 조건을 확인합니다.",
  "기존 후드 사진과 제품 규격을 확인해 교체 가능한 형태를 안내합니다.",
  "상부장 구조와 배기 연결 상태를 확인해 교체 방법을 상담합니다.",
  "모델명과 설치 공간을 확인해 새 후드의 호환 여부를 검토합니다.",
  "후드 종류와 기존 고정 방식, 배기구 위치를 함께 확인합니다.",
];

function buildDescription(
  name: string,
  seed: number
) {
  return `${
    pick(
      DESCRIPTION_STARTS,
      seed,
      4
    )(name)
  } ${
    pick(
      DESCRIPTION_ENDS,
      seed,
      11
    )
  }`;
}

/* =========================================================
   INTRO
========================================================= */

const INTRO_TEMPLATES = [
  (location: string) =>
    `${location}에서 주방후드를 교체하려면 먼저 현재 제품의 모델명과 가로 폭을 확인하는 것이 좋습니다. 같은 폭의 제품이라도 상부장 내부 공간이나 배기덕트 위치에 따라 설치 방법이 달라질 수 있습니다.`,

  (location: string) =>
    `${location}에서 렌지후드나 후황을 교체할 때는 제품 디자인만 보기보다 기존 설치 상태를 먼저 살펴보는 것이 중요합니다. 후드의 고정 방식과 배기 연결 구조를 함께 확인해야 합니다.`,

  (location: string) =>
    `${location}의 오래된 주방후드는 제품 형태에 따라 교체 방법이 달라질 수 있습니다. 슬림형인지 빌트인형인지, 벽면형 또는 천장형인지부터 확인하는 것이 좋습니다.`,

  (location: string) =>
    `${location} 주방후드 교체 상담은 기존 제품 사진을 확인하는 것부터 시작합니다. 후드 폭과 상부장 구조, 배기구 위치를 확인하면 교체 가능한 제품 형태를 판단하는 데 도움이 됩니다.`,

  (location: string) =>
    `${location}에서 후드를 새 제품으로 바꾸려면 기존 제품 철거뿐 아니라 새 후드가 현재 주방 구조와 맞는지도 확인해야 합니다. 특히 배기덕트의 위치와 설치 공간이 중요합니다.`,

  (location: string) =>
    `${location} 주거공간에는 슬림후드와 빌트인후드부터 침니형·아일랜드형까지 다양한 제품이 설치될 수 있습니다. 제품 종류별로 필요한 설치 조건도 서로 다릅니다.`,

  (location: string) =>
    `${location} 후드 교체를 준비할 때는 현재 설치 상태를 먼저 파악하는 것이 좋습니다. 제품 모델명과 설치 폭, 배기 연결 상태가 확인되면 상담도 훨씬 수월합니다.`,

  (location: string) =>
    `${location}에서 주방후드 교체를 알아본다면 비슷한 모양의 제품을 바로 구매하기보다 기존 후드의 규격과 고정 구조부터 확인해 주세요.`,
];

/* =========================================================
   상세 설명
========================================================= */

const DETAIL_TEMPLATES = [
  (name: string) =>
    `${name} 후드 교체 상담 시 제품 전체 사진과 라벨 사진을 준비하면 좋습니다. 기존 설치 상태가 확인되면 새 제품 형태와 예상 작업 범위를 검토하기 쉽습니다.`,

  (name: string) =>
    `${name} 주방후드 교체에서는 브랜드보다 실제 설치 규격이 중요합니다. 제품 폭과 배기 연결 방식이 맞는 경우 다른 브랜드 제품도 검토할 수 있습니다.`,

  (name: string) =>
    `${name}에서 기존 상부장을 유지하면서 후드를 바꾸는 경우에는 내부 공간을 확인해야 합니다. 빌트인과 슬림형 제품은 가구 구조에 따라 설치 가능 여부가 달라집니다.`,

  (name: string) =>
    `${name} 렌지후드 교체 과정에서는 기존 제품 철거 후 배기덕트와 전원 상태를 확인합니다. 현장 구조에 따라 필요한 작업 범위는 달라질 수 있습니다.`,

  (name: string) =>
    `${name} 후드 교체 전 제품 모델명을 확인해 두면 새 후드를 비교하기 좋습니다. 모델명을 확인하기 어렵다면 제품 전체 사진과 가로 폭도 도움이 됩니다.`,

  (name: string) =>
    `${name} 주방후드 상담에서는 후드 자체뿐 아니라 설치 공간까지 함께 확인합니다. 침니형과 아일랜드형은 벽면 또는 천장 구조 확인도 중요합니다.`,
];

/* =========================================================
   상담 사례 시작
========================================================= */

const CONSULT_STARTS = [
  (name: string) =>
    `${name}에서 “후드를 켜면 소음이 너무 커지고 흡입도 예전 같지 않다”는 내용으로 교체 가능 여부를 문의하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “후드 전원은 들어오는데 팬이 정상적으로 작동하지 않는다”는 문의로 상담이 시작되는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “주방 인테리어를 하면서 오래된 후드도 함께 새 제품으로 교체하고 싶다”는 문의가 들어오기도 합니다.`,

  (name: string) =>
    `${name}에서 “기존 후드와 같은 크기의 제품으로 교체할 수 있는지” 확인을 요청하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “기름때가 많고 오래 사용해 새 후드로 바꾸고 싶다”는 내용으로 교체 상담을 요청하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “오래된 후황을 요즘 사용하는 렌지후드로 바꿀 수 있는지” 문의하는 경우도 있습니다.`,

  (name: string) =>
    `${name}에서 “모델명을 모르는데 제품 사진만 보내도 상담이 가능한지” 문의하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “후드는 작동하지만 조리 냄새가 잘 빠지지 않는 것 같다”며 교체 여부를 확인하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “상부장은 그대로 사용하면서 빌트인후드만 바꾸고 싶다”는 문의가 들어오기도 합니다.`,

  (name: string) =>
    `${name}에서 “기존 침니후드가 오래돼 새 제품으로 교체하고 싶다”며 설치 조건을 문의하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “아일랜드후드를 바꿀 때 기존 천장 구조를 그대로 사용할 수 있는지” 상담을 요청하는 경우가 있습니다.`,

  (name: string) =>
    `${name}에서 “후드 조명이 켜지지 않고 작동 상태도 좋지 않아 전체 교체를 고민하고 있다”는 문의가 들어오기도 합니다.`,
];

/* =========================================================
   상담 확인
========================================================= */

const CONSULT_MIDDLES = [
  "먼저 현재 설치된 후드 전체 사진과 제품 라벨을 확인합니다. 사진을 통해 기존 제품 형태와 주변 주방가구 구조를 살펴봅니다.",

  "상담에서는 기존 후드의 가로 폭과 설치 형태를 확인하고 상부장 내부 공간과 배기덕트 연결 상태를 함께 살펴봅니다.",

  "기존 제품 사진을 기준으로 후드 형태와 설치 공간을 확인한 뒤 현재 배기 연결을 사용할 수 있는지도 검토합니다.",

  "제품 모델명이 확인되면 규격을 먼저 살펴보고, 모델명을 찾기 어렵다면 제품 사진과 실제 가로 폭을 기준으로 확인합니다.",

  "후드 자체뿐 아니라 주변 상부장이나 벽면, 천장 구조도 함께 확인합니다. 제품 형태에 따라 필요한 설치 조건이 다르기 때문입니다.",

  "현재 제품의 고정 방식과 배기 연결 방향을 확인하면 새 제품 설치 시 추가 작업이 필요한지 검토하는 데 도움이 됩니다.",
];

/* =========================================================
   작업 안내
========================================================= */

const WORK_DETAILS = [
  "교체 작업은 기존 후드를 분리한 뒤 배기덕트와 전원 상태를 확인하고 새 제품을 고정한 후 배기 연결과 작동 상태를 점검하는 순서로 진행합니다.",

  "기존 제품 철거 후 상부장 내부와 배기구를 확인하고 설치 공간에 맞춰 새 후드를 고정한 뒤 덕트를 연결합니다.",

  "기존 후드를 분리한 다음 고정 위치와 배기 연결부를 확인하고 새 제품이 설치 공간에 맞는지 살핀 후 설치합니다.",

  "기존 제품을 제거한 뒤 설치면과 배기덕트 위치를 확인하고 새 후드를 설치합니다. 마지막에는 팬 작동과 배기 상태를 확인합니다.",

  "새 후드를 설치하기 전 기존 제품 철거와 내부 구조 확인을 먼저 진행합니다. 이후 제품 고정과 배기 연결, 전원 및 작동 상태를 점검합니다.",
];

/* =========================================================
   상담 마무리
========================================================= */

const CONSULT_ENDS = [
  "비슷한 형태의 후드 교체를 알아보고 있다면 기존 후드 전체 사진과 모델명, 설치 지역을 함께 알려주시면 상담에 도움이 됩니다.",

  "교체 상담 전 후드 전체 모습과 제품 라벨, 가로 폭을 확인해 두면 제품 형태를 파악하기 좋습니다.",

  "현재 후드 종류를 정확히 몰라도 전체 사진과 설치 공간이 보이는 사진을 준비하면 기본적인 설치 형태를 확인할 수 있습니다.",

  "후드 구매부터 먼저 하기보다는 기존 설치 상태와 규격을 확인한 뒤 제품을 결정하는 것이 좋습니다.",

  "비슷해 보이는 후드라도 설치 방법이 다를 수 있으므로 제품 규격과 배기 구조를 먼저 확인하는 것이 중요합니다.",
];

/* =========================================================
   카드 데이터
========================================================= */

const HOOD_TYPES = [
  {
    title: "주방후드 · 렌지후드",
    text:
      "일반 가정용 후드는 제품 가로 폭과 고정 구조, 배기 연결 상태를 확인합니다.",
  },
  {
    title: "후황 · 슬림후드",
    text:
      "상부장 하부 또는 내부 설치 공간과 기존 배기구 위치를 확인합니다.",
  },
  {
    title: "빌트인후드",
    text:
      "주방가구 내부 공간과 기존 제품 규격을 확인한 뒤 교체 가능 여부를 검토합니다.",
  },
  {
    title: "통후드",
    text:
      "기존 제품 폭과 상부장 구조, 배기 연결 방향을 확인합니다.",
  },
  {
    title: "침니후드",
    text:
      "벽면 고정 위치와 설치 높이, 배기덕트 구조를 확인합니다.",
  },
  {
    title: "아일랜드후드",
    text:
      "천장 고정 구조와 전원, 배기 연결 위치를 함께 확인합니다.",
  },
];

const CHECKS = [
  {
    title: "제품 모델명",
    text:
      "후드 하단 또는 필터 안쪽 라벨의 모델명을 확인해 주세요.",
  },
  {
    title: "가로 폭",
    text:
      "현재 후드와 설치 공간의 가로 폭을 확인합니다.",
  },
  {
    title: "배기덕트",
    text:
      "배기구 방향과 기존 덕트 연결 상태를 살펴봅니다.",
  },
  {
    title: "상부장 구조",
    text:
      "빌트인·슬림형 제품은 가구 내부 공간 확인이 중요합니다.",
  },
  {
    title: "벽면 구조",
    text:
      "침니형 후드는 벽면 고정 위치와 설치 높이를 확인합니다.",
  },
  {
    title: "천장 구조",
    text:
      "아일랜드형 후드는 천장 고정과 배기 위치를 확인합니다.",
  },
];

const FAQS = [
  {
    q: "오래된 후드도 교체할 수 있나요?",
    a:
      "기존 제품 규격과 설치 구조를 확인한 뒤 교체 가능 여부를 검토할 수 있습니다.",
  },
  {
    q: "다른 브랜드 후드로 바꿀 수 있나요?",
    a:
      "제품 폭과 설치 공간, 배기 규격이 맞는 경우 다른 브랜드 제품도 검토할 수 있습니다.",
  },
  {
    q: "모델명을 모르는데 상담이 가능한가요?",
    a:
      "후드 전체 사진과 제품 가로 폭, 설치 공간 사진이 있으면 기본적인 형태를 확인하는 데 도움이 됩니다.",
  },
  {
    q: "빌트인후드도 교체할 수 있나요?",
    a:
      "상부장 내부 공간과 기존 제품 규격을 확인해 교체 가능 여부를 검토합니다.",
  },
  {
    q: "후드 교체 전 어떤 사진이 필요한가요?",
    a:
      "후드 전체 사진과 모델명 라벨, 주변 상부장이나 벽면이 보이는 사진을 준비하면 좋습니다.",
  },
  {
    q: "침니후드도 교체 가능한가요?",
    a:
      "벽면 고정 상태와 설치 높이, 배기 구조를 확인한 뒤 교체 조건을 검토합니다.",
  },
  {
    q: "아일랜드후드는 무엇을 확인하나요?",
    a:
      "천장 고정 구조와 전원 위치, 배기덕트 연결 상태를 함께 확인합니다.",
  },
];

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { region, district } = await params;

  const regionData =
    getRegion(region);

  const districtData =
    getDistrict(region, district);

  if (!regionData || !districtData) {
    return {
      title: "페이지를 찾을 수 없습니다",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const name =
    districtData.name;

  const seed =
    hashString(`${region}-${district}-${name}`);

  const lg = hoodGen(regionData.name, name, `${region}/${district}`);
  const title = lg.title;
  const description = lg.description;

  const caseImage =
    pick(CASE_IMAGES, seed, 15);

  const canonical =
    `${SITE.url}/area/${region}/${district}`;

  return {
    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical,
    },

    robots: {
      index: true,
      follow: true,

      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE.name,
      title,
      description,
      url: canonical,

      images: [
        {
          url:
            `${SITE.url}${caseImage.src}`,
          alt:
            caseImage.alt,
        },
      ],
    },
  };
}

/* =========================================================
   PAGE
========================================================= */

export default async function DistrictPage({
  params,
}: PageProps) {
  const { region, district } =
    await params;

  const regionData =
    getRegion(region);

  const districtData =
    getDistrict(region, district);

  if (!regionData || !districtData) {
    notFound();
  }

  const name =
    districtData.name;

  const location =
    `${regionData.name} ${name}`;

  const pageUrl =
    `${SITE.url}/area/${region}/${district}`;

  const seed =
    hashString(`${region}-${district}-${name}`);

  const pageTitle =
    buildTitle(name, seed);

  const h1 =
    pick(
      H1_TEMPLATES,
      seed,
      3
    )(name);

  const heroSubtitle =
    pick(
      HERO_SUBTITLES,
      seed,
      5
    );

  const intro =
    pick(
      INTRO_TEMPLATES,
      seed,
      7
    )(location);

  const detail =
    pick(
      DETAIL_TEMPLATES,
      seed,
      9
    )(name);

  const caseImage =
    pick(
      CASE_IMAGES,
      seed,
      15
    );

  const consultStart =
    pick(
      CONSULT_STARTS,
      seed,
      17
    )(name);

  const consultMiddle =
    pick(
      CONSULT_MIDDLES,
      seed,
      19
    );

  const workDetail =
    pick(
      WORK_DETAILS,
      seed,
      21
    );

  const consultEnd =
    pick(
      CONSULT_ENDS,
      seed,
      23
    );

  const pageHoodTypes =
    rotate(
      HOOD_TYPES,
      seed % HOOD_TYPES.length
    );

  const pageChecks =
    rotate(
      CHECKS,
      seed % CHECKS.length
    ).slice(0, 4);

  const pageFaqs =
    rotate(
      FAQS,
      seed % FAQS.length
    ).slice(0, 5);

  const otherDistricts =
    rotate(
      regionData.districts.filter(
        (item) =>
          item.slug !== district
      ),
      seed %
        Math.max(
          regionData.districts.length,
          1
        )
    );

  const schema = {
    "@context":
      "https://schema.org",

    "@graph": [
      {
        "@type":
          "WebPage",

        "@id":
          `${pageUrl}#webpage`,

        url:
          pageUrl,

        name:
          pageTitle,

        description:
          buildDescription(
            name,
            seed
          ),

        inLanguage:
          "ko-KR",

        breadcrumb: {
          "@id":
            `${pageUrl}#breadcrumb`,
        },

        mainEntity: {
          "@id":
            `${pageUrl}#service`,
        },

        primaryImageOfPage: {
          "@id":
            `${pageUrl}#image`,
        },
      },

      {
        "@type":
          "ImageObject",

        "@id":
          `${pageUrl}#image`,

        url:
          `${SITE.url}${caseImage.src}`,

        contentUrl:
          `${SITE.url}${caseImage.src}`,

        caption:
          caseImage.caption,
      },

      {
        "@type":
          "Service",

        "@id":
          `${pageUrl}#service`,

        name:
          `${name} 주방후드 교체 상담`,

        serviceType:
          "주방후드 교체",

        provider: {
          "@type":
            "Organization",

          name:
            SITE.name,

          url:
            SITE.url,

          telephone:
            SITE.phone,
        },

        areaServed: {
          "@type":
            "AdministrativeArea",

          name:
            location,
        },

        url:
          pageUrl,
      },

      {
        "@type":
          "BreadcrumbList",

        "@id":
          `${pageUrl}#breadcrumb`,

        itemListElement: [
          {
            "@type":
              "ListItem",

            position:
              1,

            name:
              "홈",

            item:
              SITE.url,
          },

          {
            "@type":
              "ListItem",

            position:
              2,

            name:
              "전국 지역",

            item:
              `${SITE.url}/area`,
          },

          {
            "@type":
              "ListItem",

            position:
              3,

            name:
              regionData.name,

            item:
              `${SITE.url}/area/${region}`,
          },

          {
            "@type":
              "ListItem",

            position:
              4,

            name:
              h1,

            item:
              pageUrl,
          },
        ],
      },
    ],
  };

  const container = {
    maxWidth:
      1100,

    margin:
      "0 auto",

    padding:
      "0 20px",
  };

  const grid = {
    display:
      "grid",

    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",

    gap:
      14,
  };

  return (
    <main
      style={{
        minHeight:
          "100vh",

        background:
          "#faf9f6",

        color:
          "#171717",

        fontFamily:
          "'Pretendard','Noto Sans KR',Arial,sans-serif",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              schema
            ).replace(
              /</g,
              "\\u003c"
            ),
        }}
      />

      {/* HEADER */}

      <header
        style={{
          background:
            "#151515",

          color:
            "#fff",

          padding:
            "17px 20px",
        }}
      >
        <div
          style={{
            ...container,

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "space-between",

            gap:
              15,
          }}
        >
          <Link
            href="/"
            style={{
              color:
                "#fff",

              textDecoration:
                "none",

              fontWeight:
                900,

              fontSize:
                21,
            }}
          >
            후드의정석
          </Link>

          <a
            href={
              SITE.phoneHref
            }
            style={{
              color:
                "#fff",

              background:
                "#a78047",

              textDecoration:
                "none",

              padding:
                "11px 14px",

              borderRadius:
                7,

              fontSize:
                12,

              fontWeight:
                900,
            }}
          >
            전화상담
          </a>
        </div>
      </header>

      {/* HERO */}

      <section
        style={{
          background:
            "linear-gradient(145deg,#111,#25201a)",

          color:
            "#fff",

          textAlign:
            "center",

          padding:
            "75px 20px",
        }}
      >
        <div
          style={{
            maxWidth:
              900,

            margin:
              "0 auto",
          }}
        >
          <p
            style={{
              color:
                "#cba266",

              fontSize:
                10,

              letterSpacing:
                2.3,

              fontWeight:
                900,

              margin:
                "0 0 15px",
            }}
          >
            HOOD MASTER · LOCAL SERVICE
          </p>

          <h1
            style={{
              margin:
                "0 0 18px",

              fontSize:
                "clamp(34px,7vw,50px)",

              lineHeight:
                1.25,

              letterSpacing:
                "-1.8px",

              fontWeight:
                900,
            }}
          >
            {h1}
          </h1>

          <p
            style={{
              margin:
                "0 0 26px",

              color:
                "#d3d3d3",

              fontSize:
                15,

              lineHeight:
                1.9,
            }}
          >
            {heroSubtitle}
          </p>

          <a
            href={
              SITE.phoneHref
            }
            style={{
              display:
                "inline-block",

              background:
                "#a78047",

              color:
                "#fff",

              textDecoration:
                "none",

              padding:
                "15px 24px",

              borderRadius:
                8,

              fontWeight:
                900,
            }}
          >
            {name} 후드 교체 전화상담
          </a>
        </div>
      </section>

      {/* BODY */}

      <div
        style={{
          ...container,

          paddingTop:
            39,

          paddingBottom:
            70,
        }}
      >
        <nav
          style={{
            color:
              "#777",

            fontSize:
              12,

            marginBottom:
              30,
          }}
        >
          <Link href="/">
            홈
          </Link>

          {" / "}

          <Link href="/area">
            전국
          </Link>

          {" / "}

          <Link
            href={`/area/${region}`}
          >
            {regionData.name}
          </Link>

          {" / "}

          {name}
        </nav>

        <section
          style={{
            marginBottom:
              42,
          }}
        >
          <h2
            style={{
              fontSize:
                28,

              lineHeight:
                1.4,

              margin:
                "0 0 18px",
            }}
          >
            {name}에서 후드를 교체하기 전에
          </h2>

          <p
            style={{
              color:
                "#555",

              fontSize:
                15,

              lineHeight:
                2,

              margin:
                "0 0 18px",
            }}
          >
            {intro}
          </p>

          <p
            style={{
              color:
                "#555",

              fontSize:
                15,

              lineHeight:
                2,

              margin:
                0,
            }}
          >
            {detail}
          </p>
        </section>

        {/* PHOTO */}

        <figure
          style={{
            margin:
              "0 0 35px",

            border:
              "1px solid #e4dfd7",

            borderRadius:
              14,

            overflow:
              "hidden",

            background:
              "#fff",
          }}
        >
          <div
            style={{
              position:
                "relative",

              aspectRatio:
                "4 / 3",

              background:
                "#eee",
            }}
          >
            <Image
              src={
                caseImage.src
              }
              alt={
                caseImage.alt
              }
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1000px"
              style={{
                objectFit:
                  "contain",
              }}
            />
          </div>

          <figcaption
            style={{
              padding:
                23,
            }}
          >
            <strong>
              {caseImage.caption}
            </strong>

            <p
              style={{
                color:
                  "#666",

                fontSize:
                  13,

                lineHeight:
                  1.85,

                margin:
                  "10px 0 0",
              }}
            >
              후드 종류와 설치 구조를 확인하기 위한
              참고 이미지입니다. 실제 제품과 작업 방법은
              현장 조건에 따라 달라질 수 있습니다.
            </p>
          </figcaption>
        </figure>

        {/* CONSULT */}

        <section
          style={{
            background:
              "#171717",

            color:
              "#fff",

            borderRadius:
              14,

            padding:
              "29px 25px",

            marginBottom:
              50,
          }}
        >
          <p
            style={{
              color:
                "#c89d5f",

              fontSize:
                10,

              fontWeight:
                900,

              letterSpacing:
                1.6,

              margin:
                "0 0 9px",
            }}
          >
            CONSULTATION GUIDE
          </p>

          <h2
            style={{
              margin:
                "0 0 20px",

              fontSize:
                23,
            }}
          >
            {name} 후드 교체 상담 예시
          </h2>

          <p
            style={{
              color:
                "#eee",

              fontSize:
                14,

              lineHeight:
                1.95,
            }}
          >
            {consultStart}
          </p>

          <p
            style={{
              color:
                "#bbb",

              fontSize:
                14,

              lineHeight:
                1.95,
            }}
          >
            {consultMiddle}
          </p>

          <div
            style={{
              borderLeft:
                "3px solid #a78047",

              paddingLeft:
                15,

              margin:
                "18px 0",
            }}
          >
            <p
              style={{
                color:
                  "#ddd",

                fontSize:
                  14,

                lineHeight:
                  1.95,

                margin:
                  0,
              }}
            >
              {workDetail}
            </p>
          </div>

          <p
            style={{
              color:
                "#999",

              fontSize:
                13,

              lineHeight:
                1.85,

              margin:
                0,
            }}
          >
            {consultEnd}
          </p>
        </section>

        {/* TYPE */}

        <section
          style={{
            marginBottom:
              50,
          }}
        >
          <h2>
            {name}에서 확인하는 후드 종류
          </h2>

          <div style={grid}>
            {pageHoodTypes.map(
              (item) => (
                <article
                  key={
                    item.title
                  }
                  style={{
                    background:
                      "#fff",

                    border:
                      "1px solid #e3ded6",

                    borderRadius:
                      10,

                    padding:
                      21,
                  }}
                >
                  <h3
                    style={{
                      margin:
                        "0 0 9px",

                      fontSize:
                        17,
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      margin:
                        0,

                      color:
                        "#666",

                      fontSize:
                        13,

                      lineHeight:
                        1.8,
                    }}
                  >
                    {item.text}
                  </p>
                </article>
              )
            )}
          </div>
        </section>

        {/* CHECK */}

        <section
          style={{
            marginBottom:
              50,
          }}
        >
          <h2>
            {name} 후드 교체 전 체크
          </h2>

          <div style={grid}>
            {pageChecks.map(
              (item, index) => (
                <article
                  key={
                    item.title
                  }
                  style={{
                    background:
                      "#efe9df",

                    borderRadius:
                      10,

                    padding:
                      21,
                  }}
                >
                  <small
                    style={{
                      color:
                        "#9a7542",

                      fontWeight:
                        900,
                    }}
                  >
                    CHECK {index + 1}
                  </small>

                  <h3
                    style={{
                      margin:
                        "9px 0",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      margin:
                        0,

                      color:
                        "#666",

                      fontSize:
                        13,

                      lineHeight:
                        1.8,
                    }}
                  >
                    {item.text}
                  </p>
                </article>
              )
            )}
          </div>
        </section>

        {/* FAQ */}

        <section
          style={{
            marginBottom:
              50,
          }}
        >
          <h2>
            {name} 후드 교체 FAQ
          </h2>

          <div
            style={{
              display:
                "grid",

              gap:
                10,
            }}
          >
            {pageFaqs.map(
              (faq) => (
                <details
                  key={
                    faq.q
                  }
                  style={{
                    background:
                      "#fff",

                    border:
                      "1px solid #e3ded6",

                    borderRadius:
                      9,

                    padding:
                      "18px 20px",
                  }}
                >
                  <summary
                    style={{
                      cursor:
                        "pointer",

                      fontWeight:
                        800,

                      lineHeight:
                        1.7,
                    }}
                  >
                    {faq.q}
                  </summary>

                  <p
                    style={{
                      color:
                        "#666",

                      lineHeight:
                        1.85,

                      fontSize:
                        13,

                      margin:
                        "13px 0 0",
                    }}
                  >
                    {faq.a}
                  </p>
                </details>
              )
            )}
          </div>
        </section>

        {/* LINKS */}

        <section>
          <h2>
            {regionData.name} 다른 지역
          </h2>

          <div
            style={{
              display:
                "flex",

              flexWrap:
                "wrap",

              gap:
                8,
            }}
          >
            {otherDistricts.map(
              (item) => (
                <Link
                  key={
                    item.slug
                  }
                  href={`/area/${region}/${item.slug}`}
                  style={{
                    background:
                      "#fff",

                    border:
                      "1px solid #ddd",

                    borderRadius:
                      6,

                    padding:
                      "10px 12px",

                    color:
                      "#555",

                    textDecoration:
                      "none",

                    fontSize:
                      12,
                  }}
                >
                  {item.name} 후드 교체
                </Link>
              )
            )}
          </div>
        </section>
      </div>

      {/* CONTACT */}

      <section
        style={{
          background:
            "#ede7dd",

          padding:
            "62px 20px",

          textAlign:
            "center",
        }}
      >
        <h2
          style={{
            margin:
              "0 0 13px",

            fontSize:
              27,
          }}
        >
          {name} 후드 교체 상담
        </h2>

        <p
          style={{
            margin:
              "0 0 24px",

            color:
              "#666",

            lineHeight:
              1.85,

            fontSize:
              13,
          }}
        >
          기존 후드 전체 사진과 모델명,
          설치 지역을 준비해 주세요.
        </p>

        <a
          href={
            SITE.phoneHref
          }
          style={{
            display:
              "inline-block",

            background:
              "#171717",

            color:
              "#fff",

            textDecoration:
              "none",

            padding:
              "16px 27px",

            borderRadius:
              8,

            fontWeight:
              900,
          }}
        >
          {SITE.phone}
        </a>
      </section>

      <LocalGenBlock c={hoodGen(regionData.name, districtData.name, `${region}/${district}`)} />

      <footer
        style={{
          background:
            "#121212",

          color:
            "#aaa",

          textAlign:
            "center",

          padding:
            "29px 20px 105px",

          fontSize:
            12,

          lineHeight:
            1.9,
        }}
      >
        <strong
          style={{
            color:
              "#fff",
          }}
        >
          후드의정석
        </strong>

        <div>
          전국 주방후드 교체 상담
        </div>

        <div>
          {SITE.phone}
        </div>
      </footer>

      <a
        href={
          SITE.phoneHref
        }
        aria-label={`${name} 후드 교체 전화상담`}
        style={{
          position:
            "fixed",

          zIndex:
            100,

          left:
            15,

          right:
            15,

          bottom:
            13,

          background:
            "#a78047",

          color:
            "#fff",

          padding:
            "16px",

          borderRadius:
            10,

          textAlign:
            "center",

          textDecoration:
            "none",

          fontWeight:
            900,

          boxShadow:
            "0 7px 25px rgba(0,0,0,.22)",
        }}
      >
        전화상담 · {SITE.phone}
      </a>
    </main>
  );
}
