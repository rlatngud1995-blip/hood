/* 실제 시공 전후 사진 4장 */
export const PHOTOS = [
  { src: "/12B08037-6AD2-4EF2-AB3F-2F9FAA2EE6A2.png", alt: "나무 상부장 아래 검게 변한 통후드를 은색 새 제품으로 바꾼 전후 사진", caption: "통후드 전후" },
  { src: "/10D74E67-C29E-41AD-85D7-64D8092D6C4D.png", alt: "타일 벽에 달린 침니후드를 새 침니후드로 바꾼 전후 사진", caption: "침니후드 전후" },
  { src: "/310B47AA-B344-4A17-9160-AC277DBF595E.png", alt: "구리색 아일랜드후드를 사각 박스형 아일랜드후드로 바꾼 전후 사진", caption: "아일랜드후드 전후" },
  { src: "/ECAD3A3D-6C53-43BF-A443-01A321496AE2.png", alt: "누렇게 변한 슬림형 후드 필터 면과 교체한 새 후드의 비교 사진", caption: "슬림형 후드 전후" },
] as const;

export const photoFor = (topic: string, i: number) =>
  topic === "care" ? PHOTOS[3] : PHOTOS[i % PHOTOS.length];
