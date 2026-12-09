/*
 * 관리 쪽 미리보기 — 문서 id → 그 문서가 보이는 사이트 쪽들(2026-12-09). 첫 항목이 처음 열리는 쪽.
 * 클라이언트 부품(PreviewDock)이 읽으니 fs · 서버 전용 모듈을 import 하지 않는다. 문서를 더하면(docs.ts) 여기도 더한다.
 */
export type PreviewPage = { label: string; href: string };

const HOME: PreviewPage = { label: "홈", href: "/" };

const FIXED: Record<string, PreviewPage[]> = {
  photos: [HOME, { label: "병원소개", href: "/about" }, { label: "의료진", href: "/about/doctors" }, { label: "진료 분야(만성피로)", href: "/functional/fatigue" }, { label: "특수 프로그램(HBOT)", href: "/special/hbot" }],
  clinic: [HOME, { label: "진료시간 · 오시는 길", href: "/about/visit" }],
  programs: [HOME, { label: "진료 분야", href: "/functional" }, { label: "특수 프로그램(HBOT)", href: "/special/hbot" }],
  "test-items": [{ label: "진료 분야(검사 표)", href: "/functional/fatigue" }],
  checkups: [{ label: "웰케어 검진 프로그램", href: "/checkup" }, { label: "웰케어 검진", href: "/checkup/adult" }, { label: "홈", href: "/" }, { label: "어린이 검진", href: "/checkup/kids" }, { label: "맞춤 검진", href: "/checkup/custom" }],
  articles: [{ label: "소식 · 칼럼", href: "/news" }],
  "non-covered": [{ label: "비급여 진료비", href: "/non-covered" }],
  doctors: [{ label: "의료진", href: "/about/doctors" }, { label: "진료시간 · 오시는 길", href: "/about/visit" }, HOME],
  videos: [{ label: "의료진(웰케어TV)", href: "/about/doctors#tv" }],
  books: [{ label: "의료진(저서)", href: "/about/doctors#works" }],
};

export function previewPages(id: string): PreviewPage[] {
  if (id.startsWith("care/")) return [{ label: "진료 분야 상세", href: `/functional/${id.slice(5)}` }, { label: "진료 분야 목록", href: "/functional" }];
  if (id.startsWith("programs/")) return [{ label: "특수 프로그램 상세", href: `/special/${id.slice(9)}` }];
  return FIXED[id] ?? [];
}
