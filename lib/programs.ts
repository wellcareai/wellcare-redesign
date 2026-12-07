/**
 * 프로그램 이름과 주소 — fs 없는 순수 상수. 클라이언트에서도 읽는다.
 * 값은 `content/data/programs.json` 에 있고 admin 에서 고친다.
 */

import data from "@/content/data/programs.json";
import type { Cost } from "./care";

export type Program = {
  slug: string;
  /** 메뉴·제목 표기 */
  name: string;
  /** 칩·좁은 자리 표기 */
  short: string;
  href: string;
  /** 목록 카드 한 줄 설명 */
  summary: string;
  /** 홈 카드의 '이런 분께' 한 줄 — 프로그램 원고의 적용 대상 문장 그대로. 비면 그리지 않는다 */
  who?: string;
  /** 비용 칸 — 특수 프로그램 (2026-12-04 요청서 2-5). 값이 비면 그리지 않는다 */
  cost?: Cost[];
};

export const FUNCTIONAL: Program[] = data.functional;
export const SPECIAL: Program[] = data.special;

export const ALL_PROGRAMS = [...FUNCTIONAL, ...SPECIAL];

export function findProgram(slug: string): Program | undefined {
  return ALL_PROGRAMS.find((p) => p.slug === slug);
}
