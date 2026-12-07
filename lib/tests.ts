/**
 * 기능의학 검사 전체 — 피그마 "리디자인 · 검사 전체"(314:4604) 의 다섯 묶음 스물하나.
 *
 * 문장은 병원이 쓴 검사 설명이라 고치지 않고 배치만 정한다.
 * 관련 프로그램은 slug 로 두고, 화면에서 `lib/programs.ts` 의 FUNCTIONAL 로 이름을 찾는다.
 * 값은 `content/data/tests.json` 에 있고 admin 에서 고친다. fs 를 읽지 않는다.
 */

import data from "@/content/data/tests.json";

export type FunctionalSlug = "fatigue" | "stress" | "brain" | "gut" | "autonomic" | "detox" | "glycation";

export type TestImage = {
  src: string;
  alt: string;
  /** 피그마 크롭(장비·도표)은 contain, 정방형 사진은 cover */
  fit?: "contain" | "cover";
};

export type ClinicalTest = {
  id: string;
  title: string;
  body: string[];
  programs: FunctionalSlug[];
  image?: TestImage;
};

export type TestGroup = { id: string; label: string; items: ClinicalTest[] };

export const TEST_GROUPS = data.groups as unknown as TestGroup[];

export const TEST_COUNT = TEST_GROUPS.reduce((n, g) => n + g.items.length, 0);

/** 머리말 아래 대표 카드 넷 — 피그마 "대표 검사 4". 사진은 카드용 크롭이 따로 있으면 그것을 쓴다 */
export const FEATURED_TESTS = data.featured as { id: string; image?: TestImage }[];

export function findTest(id: string): ClinicalTest | undefined {
  for (const g of TEST_GROUPS) {
    const hit = g.items.find((t) => t.id === id);
    if (hit) return hit;
  }
  return undefined;
}
