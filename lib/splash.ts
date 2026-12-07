/**
 * 홈 첫 진입 인트로(스플래시) — 2026-12-06 대표 "처음 들어오면 로고가 네온처럼 그려지고 … 그다음 히어로". 같은 날 로고 영상 v2 연출로 교체(슬로건 줄은 뺐다).
 * 부품 components/Splash.tsx, 값 · 타이밍은 globals.css "첫 진입 인트로" 절.
 *
 * 조건: 홈("/") · 이 탭(세션)에서 처음 · 움직임 줄이기 아님. 셋 다 맞으면 첫 그림 전에 <html> 에 `splash-on`(인트로 보임) · `splash-run`(밑의 첫 화면 등장 늦춤)을 붙인다.
 * CSS 는 그 클래스가 있을 때만 인트로를 보인다 — 자바스크립트가 없으면 인트로가 아예 없고, 사진이 먼저 보였다가 덮이는 깜빡임도 없다.
 * 세션 기록은 어느 쪽이든 처음 열릴 때 여기서 바로 남긴다 — 다른 쪽으로 먼저 들어온 뒤 홈을 새로 열어도, 인트로 도중 새로고침해도 다시 나오지 않는다.
 * sessionStorage 를 못 쓰면 인트로를 내지 않는다.
 */

export const SPLASH_STORAGE_KEY = "wc-splash";
export const SPLASH_CLASS = "splash-on";
/** 인트로 밑 첫 화면의 등장을 늦추는 표시 — 인트로가 끝난 뒤에도 잠깐 남겨 두었다가(등장이 다 끝난 뒤) 지운다. 바로 지우면 늦춘 값이 풀리며 등장이 건너뛴다 */
export const SPLASH_RUN_CLASS = "splash-run";
export const SPLASH_SKIP_CLASS = "splash-skip";
/** 인트로가 걷히기 시작할 때 Splash 가 window 에 쏘는 이벤트 — HeroSlides 가 이때부터 첫 장 7초를 센다 */
export const SPLASH_LIFT_EVENT = "wc-splash-lift";

/** <head> 에 그대로 넣는 작은 스크립트 — 인트로를 낼 때만 로고 그림(36KB)을 먼저 받게 한다(리본이 늦게 튀어나오지 않게) */
export const SPLASH_INIT_SCRIPT = `(function(){try{var s=sessionStorage,seen=s.getItem("${SPLASH_STORAGE_KEY}");s.setItem("${SPLASH_STORAGE_KEY}","1");if(seen||location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document,l=d.createElement("link");l.rel="preload";l.as="image";l.href="/logo/wellcare-white.png";d.head.appendChild(l);d.documentElement.classList.add("${SPLASH_CLASS}","${SPLASH_RUN_CLASS}")}catch(e){}})();`;

/** 로고 W 마크 리본의 가운데 선 — public/logo/wellcare.png(944×160)의 알파 값을 줄별로 읽어 만든 한 붓 경로. 네온 선 + 리본 채움 마스크(굵기 72)에 쓴다 */
export const SPLASH_W_PATH =
  "M25 6C25.5 9 26.5 16.5 28 22C29.5 27.5 32 33 35 38C38 43 40.3 44.3 43 48C45.8 51.7 48.9 56 51.5 60C54.1 64 56.3 68 58.5 72C60.7 76 62.6 80 64.5 84C66.4 88 68.4 92.7 70 96C71.6 99.3 72.2 100 74 104C75.8 108 78.8 114.3 81 120C83.2 125.7 85.5 132.5 87 138C88.5 143.5 89.5 150.5 90 153C90.5 150.5 91.3 143.5 93 138C94.7 132.5 97.2 126 100 120C102.8 114 107.3 107 110 102C112.8 97 114.1 94 116.5 90C118.9 86 121.5 82 124.5 78C127.5 74 131.1 69.3 134.5 66C137.9 62.7 143.3 59.3 145 58C146.8 59.3 152.1 62.7 155.5 66C158.9 69.3 162.5 74 165.5 78C168.5 82 171 86 173.5 90C176 94 177.7 97 180.5 102C183.3 107 187.7 114 190.5 120C193.3 126 195.8 132.5 197.5 138C199.2 143.5 200 150.5 200.5 153C200.9 150.5 201.7 143.5 203 138C204.3 132.5 206.3 126 208.5 120C210.8 114 214.6 106 216.5 102C218.4 98 218.5 99 220 96C221.5 93 223.6 88 225.5 84C227.4 80 229.3 76 231.5 72C233.7 68 235.9 64 238.5 60C241.1 56 244.1 52 247 48C249.9 44 253 40.5 256 36C259 31.5 261.5 27.5 263 22C264.5 16.5 265.5 9 266 6";
