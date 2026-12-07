/**
 * 웰케어 검진 프로그램 — 2026-12-04 11-30 병원 요청서 6 (TABLE 71~76) 원문.
 * 값은 `content/data/checkups.json`(관리자에서 고침). 엑셀의 가격 · 할인율 · NEURO 패키지는 넣지 않는다(요청서 2-5).
 * 성인은 단계마다 앞 단계를 모두 포함한다 — `base` 가 '스탠다드 전체' 같은 앞 단계 한 줄, `tests` 는 이 단계에서 더하는 검사.
 * 어린이 혈액검사 표의 ○ 중 원문에서 칸이 합쳐져 보인 줄(키즈 플러스 · 그로스 둘 다)은 병원 확인이 필요하다.
 */

import data from "@/content/data/checkups.json";
import type { Cost } from "./care";

export type AdultTier = { n: string; name: string; en: string; base: string; tests: string[]; desc: string; cost: Cost[] };
export type KidsTier = { n: string; name: string; target: string; tests: string[]; cost: Cost[] };
export type BloodRow = { group: string; items: string; plus: boolean; growth: boolean };

export const ADULT = data.adult as { title: string; tiers: AdultTier[] };
export const KIDS = data.kids as { title: string; lead: string[]; tiers: KidsTier[]; guide: { name: string; desc: string }[]; blood: BloodRow[] };
export const CUSTOM = data.custom as { title: string; lead: string[]; cost: Cost[] };

/** 검진 세 묶음 — /checkup 카드와 메뉴 */
export const CHECKUP_GROUPS = [
  { href: "/checkup/adult", title: ADULT.title, desc: ADULT.tiers.map((t) => t.name.replace(/^웰케어\s|\s검진$/g, "")).join(" · ") },
  { href: "/checkup/kids", title: KIDS.title, desc: KIDS.lead[0] },
  { href: "/checkup/custom", title: CUSTOM.title, desc: CUSTOM.lead[0] },
];
