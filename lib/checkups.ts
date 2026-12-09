/**
 * 웰케어 검진 프로그램 — 2026-12-04 11-30 병원 요청서 6 (TABLE 71~76) 원문.
 * 값은 `content/data/checkups.json`(관리자에서 고침). 엑셀의 가격 · 할인율 · NEURO 패키지는 넣지 않는다(요청서 2-5).
 * 2026-12-09: 성인 검진을 기본 검진(4) + 추가 검진 패키지(7) 구성으로 바꿨다(사용자가 준 시안 사이트 내용, 병원 확인 대기). 예전 네 단계(스탠다드~프리미엄)는 git 기록에.
 * 어린이 혈액검사 표의 ○ 중 원문에서 칸이 합쳐져 보인 줄(키즈 플러스 · 그로스 둘 다)은 병원 확인이 필요하다.
 */

import data from "@/content/data/checkups.json";
import type { Cost } from "./care";

export type BasicStep = { name: string; desc: string };
export type PlusPackage = { name: string; when: string; tests: string[] };
export type Adult = {
  title: string;
  lead: string[];
  /** 기본 검진 — 모든 분이 받는 검사(번호 순) */
  basic: { title: string; desc: string; steps: BasicStep[] };
  /** 추가 검진 패키지 — 걱정되는 부분별 묶음 */
  plus: { title: string; desc: string; packages: PlusPackage[] };
  costNote: string;
  cost: Cost[];
};
export type KidsTier = { n: string; name: string; target: string; tests: string[]; cost: Cost[] };
export type BloodRow = { group: string; items: string; plus: boolean; growth: boolean };

export const ADULT = data.adult as Adult;
export const KIDS = data.kids as { title: string; lead: string[]; tiers: KidsTier[]; guide: { name: string; desc: string }[]; blood: BloodRow[] };
export const CUSTOM = data.custom as { title: string; lead: string[]; cost: Cost[] };

/** 검진 세 묶음 — /checkup 카드와 메뉴 */
export const CHECKUP_GROUPS = [
  { href: "/checkup/adult", title: ADULT.title, desc: ADULT.lead.join(" ") },
  { href: "/checkup/kids", title: KIDS.title, desc: KIDS.lead[0] },
  { href: "/checkup/custom", title: CUSTOM.title, desc: CUSTOM.lead[0] },
];
