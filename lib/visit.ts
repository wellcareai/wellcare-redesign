/**
 * 오시는 길 — 홈과 진료시간·오시는 길 쪽이 같은 값을 쓴다.
 * 2026-11-28 병원 요청: 자동차 항목은 빼고, 지하철·버스는 낱말 대신 그림으로, 선정릉역은 한 번만 적는다.
 */
import data from "@/content/data/clinic.json";

/** 네이버 지도 길찾기 — 도착지 '웰케어의원' 이 채워진 대중교통 길찾기 */
export const DIRECTIONS_URL = `https://map.naver.com/p/directions/-/127.0439661,37.5093284,${encodeURIComponent("웰케어의원")},${data.naverPlaceId},PLACE_POI/-/transit`;

export const SUBWAY = { label: "지하철", line: "선정릉역 4번 출구에서 선릉역 방향 도보 1분" };

export const BUS = {
  label: "버스",
  stop: "‘무형문화재 전수회관 앞’ 하차",
  routes: [
    { kind: "간선", nums: "472" },
    { kind: "지선", nums: "3412, 4412, 6411" },
    { kind: "마을", nums: "강남07" },
  ],
};

export const BLOG_URL = data.social.find((s) => s.key === "blog")?.href ?? "https://blog.naver.com/wellcareclinic";
