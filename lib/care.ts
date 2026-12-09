/**
 * 진료 분야 여섯 쪽 원고 — 2026-12-04 11-30 병원 요청서 5-2~5-7 (TABLE 27~69) 원문.
 * 값은 `content/care/<slug>.json`(관리자에서 고침), 검사 항목은 `content/data/test-items.json` 하나를 여러 쪽이 함께 쓴다.
 * 옛 원고 `content/functional/*.json` 은 쓰지 않는다. fs 를 읽지 않는다(정적 import).
 * 문장은 병원 원고 그대로 — 배열의 한 줄이 원문의 줄바꿈('/') 하나다.
 */

import autonomic from "@/content/care/autonomic.json";
import detox from "@/content/care/detox.json";
import fatigue from "@/content/care/fatigue.json";
import glycation from "@/content/care/glycation.json";
import gut from "@/content/care/gut.json";
import stress from "@/content/care/stress.json";
import testItems from "@/content/data/test-items.json";

/** 비용 한 줄 — 구분(급여 | 비급여 | 외국인)과 금액 또는 문구. 값이 비면 화면에 그리지 않는다 (요청서 2-5) */
export type Cost = { kind: string; label: string; value: string };

export type TestItem = {
  /** 영문 주소 · 앵커용 (예: gut-microbiome) */
  slug: string;
  name: string;
  /** 검사 방법 */
  how: string;
  /** 준비 사항 */
  prep: string;
  /** 결과 안내 방식 */
  result: string;
  cost: Cost[];
};

export type CareDoc = {
  slug: string;
  /** 한 줄 설명 — 첫 줄이 목록 카드 한 줄 */
  lead: string[];
  /** 이런 증상이 있으신가요? */
  symptoms: string[];
  /** 알아보기 — 소제목별 정의 */
  learn: { heading: string; body: string[] }[];
  /** 기능의학 검사 항목 — test 는 test-items.json 의 slug, desc 는 이 쪽의 '무엇을 보나요' */
  tests: { test: string; desc: string }[];
  /** 기능의학적 접근 — 번호 목록 */
  approach: { title: string; body: string[] }[];
  /** 관련 특수 프로그램 slug */
  related: string[];
  /** 원장님 유튜브 영상 id 또는 주소 — 비면 안 그린다 (2026-12-09 병원 회의) */
  youtube: string;
  faq: { question: string; answer: string[] }[];
  cost: Cost[];
};

const DOCS: Record<string, CareDoc> = { fatigue, stress, gut, autonomic, detox, glycation };

export function getCare(slug: string): CareDoc | undefined {
  return DOCS[slug];
}

export const TEST_ITEMS = testItems.items as TestItem[];

export function findTestItem(slug: string): TestItem | undefined {
  return TEST_ITEMS.find((t) => t.slug === slug);
}

/** 이 검사를 쓰는 진료 분야 쪽과 그 쪽의 '무엇을 보나요' 원문 — 검사 상세 쪽(/tests/<slug>)의 역참조 */
export function careUsing(testSlug: string): { slug: string; desc: string }[] {
  return Object.values(DOCS).flatMap((d) => d.tests.filter((t) => t.test === testSlug).map((t) => ({ slug: d.slug, desc: t.desc })));
}
