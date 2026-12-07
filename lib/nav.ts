import { FUNCTIONAL, SPECIAL } from "./programs";

/**
 * 정보 구조 — 2026-12-04 11-30 병원 요청서 1(TABLE 1·2·3). 이 다섯 메뉴가 머리말·모바일 메뉴·바닥글의 원천이다.
 * 웰케어 스토리 메뉴는 뺐다(옛 주소는 next.config.ts redirects). 진료 분야·특수 프로그램 하위 이름은 programs.json.
 * 아직 없는 쪽(/checkup/*, /consult/*, /functional 목록)은 작업 B·C 에서 만든다.
 */

export type NavLink = {
  label: string;
  href: string;
  /** 다른 사이트 — 새 창으로 열고 표시를 붙인다 */
  external?: boolean;
};

export type NavMenu = NavLink & { items: NavLink[] };

/** 웰케어 라이프 소개 홈페이지 (같은 건물 4층) */
export const LIFE_URL = "https://wellcarelife.co.kr/";

export const FIRST_VISIT_HREF = "/consult/first-visit";

export const NAV: NavMenu[] = [
  {
    label: "병원소개",
    href: "/about",
    items: [
      { label: "웰케어클리닉 소개", href: "/about" },
      { label: "의료진 소개", href: "/about/doctors" },
      { label: "진료시간 및 오시는 길", href: "/about/visit" },
    ],
  },
  {
    label: "진료 분야",
    href: "/functional",
    items: FUNCTIONAL.map((p) => ({ label: p.name, href: p.href })),
  },
  {
    label: "웰케어 검진 프로그램",
    href: "/checkup",
    items: [
      { label: "웰케어 성인 검진", href: "/checkup/adult" },
      { label: "웰케어 어린이 검진", href: "/checkup/kids" },
      { label: "웰케어 맞춤 검진", href: "/checkup/custom" },
    ],
  },
  {
    label: "특수 프로그램",
    href: SPECIAL[0].href,
    items: [...SPECIAL.map((p) => ({ label: p.name, href: p.href })), { label: "웰케어 라이프", href: LIFE_URL, external: true }],
  },
  {
    label: "상담 및 예약",
    href: FIRST_VISIT_HREF,
    items: [
      { label: "첫 진료 안내", href: FIRST_VISIT_HREF },
      { label: "제휴 안내", href: "/consult/partnership" },
    ],
  },
];

/** 메뉴의 갈래 — 이 경로로 시작하면 그 메뉴가 지금 쪽이다 */
const SECTION: Record<string, string> = {
  병원소개: "/about",
  "진료 분야": "/functional",
  "웰케어 검진 프로그램": "/checkup",
  "특수 프로그램": "/special",
  "상담 및 예약": "/consult",
};

/** 상단 메뉴 중 지금 보는 쪽 */
export function isMenuActive(menu: NavMenu, pathname: string): boolean {
  const base = SECTION[menu.label] ?? menu.href;
  return pathname === base || pathname.startsWith(base + "/");
}

/** 꼬리말 링크 두 기둥 */
export const FOOTER_LINKS: NavLink[][] = [
  [
    { label: "병원소개", href: "/about" },
    { label: "의료진 소개", href: "/about/doctors" },
    { label: "진료 분야", href: "/functional" },
    { label: "웰케어 검진 프로그램", href: "/checkup" },
  ],
  [
    { label: "특수 프로그램", href: SPECIAL[0].href },
    { label: "진료시간 및 오시는 길", href: "/about/visit" },
    { label: "첫 진료 안내", href: FIRST_VISIT_HREF },
    { label: "비급여고지", href: "/non-covered" },
  ],
];
