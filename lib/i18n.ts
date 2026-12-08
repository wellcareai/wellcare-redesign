/*
 * 외국어 안내 — 2026-12-08 사용자 "언어도 다 다르게 … 일단 영어 중국어 일본어 먼저".
 * 한국어 사이트는 그대로 두고, 언어마다 한 쪽짜리 안내(/en · /zh · /ja)를 둔다(상세 쪽은 한국어 쪽으로 연결).
 * 이 파일은 머리말 · 바닥글 · 떠 있는 버튼(클라이언트 부품)도 읽으니 fs · 서버 전용 모듈을 import 하지 않는다.
 * 쪽 본문 번역은 lib/intl-content.ts.
 */

export const LOCALES = ["en", "zh", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export type Lang = "ko" | Locale;

/** 언어 메뉴 — 순서대로 보인다. htmlLang 은 그 언어 글을 감싸는 요소의 lang 값 */
export const LANGS: { code: Lang; href: string; label: string; short: string; htmlLang: string }[] = [
  { code: "ko", href: "/", label: "한국어", short: "KO", htmlLang: "ko" },
  { code: "en", href: "/en", label: "English", short: "EN", htmlLang: "en" },
  { code: "zh", href: "/zh", label: "简体中文", short: "中文", htmlLang: "zh-Hans" },
  { code: "ja", href: "/ja", label: "日本語", short: "日本語", htmlLang: "ja" },
];

export const HTML_LANG: Record<Locale, string> = { en: "en", zh: "zh-Hans", ja: "ja" };

/** 주소가 외국어 안내 쪽이면 그 언어, 아니면 null(한국어) */
export function localeOf(pathname: string): Locale | null {
  const seg = pathname.split("/")[1];
  return (LOCALES as readonly string[]).includes(seg) ? (seg as Locale) : null;
}

/** 외국어 쪽에서는 병원 이름을 로고 표기 그대로 쓴다(중국어 · 일본어 음역 표기는 병원이 정한 것이 없다) */
export const CLINIC_NAME_INTL = "WellCare Clinic";

export type Ui = {
  /** 머리말 — 같은 쪽 구간으로 가는 메뉴 */
  nav: { id: string; label: string }[];
  langMenu: string;
  home: string;
  phoneLabel: string;
  kakaoLabel: string;
  /** 모바일 아래 띠 세 칸 */
  bar: { kakao: string; phone: string; location: string };
  quick: string;
  footer: { korean: string; terms: string; privacy: string; legal: { name: string; director: string; biz: string; fax: string; email: string }; menu: string };
  address: string;
};

export const UI: Record<Locale, Ui> = {
  en: {
    nav: [
      { id: "about", label: "About" },
      { id: "care", label: "Areas of Care" },
      { id: "programs", label: "Programs" },
      { id: "first-visit", label: "First Visit" },
      { id: "location", label: "Hours & Location" },
    ],
    langMenu: "Language",
    home: "WellCare Clinic home",
    phoneLabel: "Call us",
    kakaoLabel: "KakaoTalk",
    bar: { kakao: "KakaoTalk", phone: "Call", location: "Location" },
    quick: "Quick contact",
    footer: {
      korean: "Korean site",
      terms: "Terms of Use (Korean)",
      privacy: "Privacy Policy (Korean)",
      legal: { name: "Registered name", director: "Director", biz: "Business reg. no.", fax: "Fax", email: "Email" },
      menu: "Footer menu",
    },
    address: "5F, 571 Seolleung-ro, Gangnam-gu, Seoul, Republic of Korea",
  },
  zh: {
    nav: [
      { id: "about", label: "诊所介绍" },
      { id: "care", label: "诊疗领域" },
      { id: "programs", label: "体检与特色项目" },
      { id: "first-visit", label: "初诊指南" },
      { id: "location", label: "时间与交通" },
    ],
    langMenu: "语言",
    home: "WellCare Clinic 首页",
    phoneLabel: "电话咨询",
    kakaoLabel: "KakaoTalk 咨询",
    bar: { kakao: "KakaoTalk", phone: "电话", location: "交通" },
    quick: "快速联系",
    footer: {
      korean: "韩语网站",
      terms: "使用条款（韩语）",
      privacy: "隐私政策（韩语）",
      legal: { name: "机构名称", director: "代表院长", biz: "营业执照号", fax: "传真", email: "电子邮箱" },
      menu: "页脚菜单",
    },
    address: "韩国首尔市江南区宣陵路571号5层",
  },
  ja: {
    nav: [
      { id: "about", label: "クリニック紹介" },
      { id: "care", label: "診療分野" },
      { id: "programs", label: "検診・特殊プログラム" },
      { id: "first-visit", label: "初診のご案内" },
      { id: "location", label: "診療時間・アクセス" },
    ],
    langMenu: "言語",
    home: "WellCare Clinic ホーム",
    phoneLabel: "お電話",
    kakaoLabel: "カカオトーク",
    bar: { kakao: "カカオトーク", phone: "電話", location: "アクセス" },
    quick: "お問い合わせ",
    footer: {
      korean: "韓国語サイト",
      terms: "利用規約（韓国語）",
      privacy: "個人情報処理方針（韓国語）",
      legal: { name: "医療機関名", director: "代表院長", biz: "事業者登録番号", fax: "FAX", email: "メール" },
      menu: "フッターメニュー",
    },
    address: "大韓民国 ソウル特別市 江南区 宣陵路571 5階",
  },
};
