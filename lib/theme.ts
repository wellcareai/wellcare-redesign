/**
 * 포인트 색 시안 — 2026-12-04 11-30 요청서 2-4 (진한 초록 교체, 시안 셋 중 병원이 고른다).
 * 값은 `app/globals.css` (navy = @theme 기본, 나머지는 html[data-theme]).
 * 고르는 법: 주소 뒤 `?color=navy|warmgray|mint`, 또는 화면 오른쪽 아래 '색 시안' 버튼. 고른 값은 localStorage 에 남는다.
 */

export const THEMES = [
  { key: "navy", label: "네이비" },
  { key: "warmgray", label: "웜그레이" },
  { key: "mint", label: "민트" },
] as const;

export type ThemeKey = (typeof THEMES)[number]["key"];

export const DEFAULT_THEME: ThemeKey = "navy";
export const THEME_STORAGE_KEY = "wc-color";

/** 전환 버튼 묶음은 기본으로 숨긴다(2026-12-08 사용자 요청). 보이려면 환경변수 NEXT_PUBLIC_COLOR_PREVIEW=1 */
export const COLOR_PREVIEW = process.env.NEXT_PUBLIC_COLOR_PREVIEW === "1";

/** <head> 에 그대로 넣는 작은 스크립트 — 첫 그림 전에 data-theme 를 정해 깜빡이지 않게 한다 */
export const THEME_INIT_SCRIPT = `(function(){try{var ok=${JSON.stringify(THEMES.map((t) => t.key))};var t=new URLSearchParams(location.search).get("color");if(ok.indexOf(t)>=0){localStorage.setItem("${THEME_STORAGE_KEY}",t)}else{t=localStorage.getItem("${THEME_STORAGE_KEY}")}if(ok.indexOf(t)>=0){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;
