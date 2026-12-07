/**
 * 병원 기준값 — 값은 `content/data/clinic.json` 에 있고 admin 에서 고친다.
 * 여기서는 모양만 정하고 파생값(mapUrl)을 붙인다.
 */
import data from "@/content/data/clinic.json";

export const CLINIC = {
  name: data.name,
  en: data.en,
  enFull: data.enFull,
  legalName: data.legalName,
  director: data.director,
  telephone: data.telephone,
  telephoneDots: data.telephoneDots,
  telephoneE164: data.telephoneE164,
  fax: data.fax,
  address: data.address,
  mapUrl: `https://map.naver.com/p/entry/place/${data.naverPlaceId}`,
  kakaoChat: data.kakaoChat,
  kakaoChannel: data.kakaoChannel,
  email: data.email,
  businessNumber: data.businessNumber,
};

export const HOURS: { label: string; value: string }[] = data.hours;

/** 상단 안내 띠 한 줄 */
export const HOURS_LINE: string = data.hoursLine;

/**
 * 홈 '소식' 카드 — 이벤트 · 공지 (2026-12-04 11-30 요청서 2-6). admin 의 병원 정보에서 고친다.
 * link 가 비어 있으면 카드를 누를 때 카카오톡 상담으로 간다. 기간 · 조건은 받은 것이 없어 적지 않는다.
 */
export type Notice = { category: string; title: string; link: string };
export const NOTICES: Notice[] = data.notices;

export const OPENING_HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:30" },
  { days: ["Saturday"], opens: "08:30", closes: "14:00" },
] as const;

export const SOCIAL: { key: string; label: string; href: string }[] = data.social;

export const SITE_URL = "https://wellcareclinic.co.kr";
