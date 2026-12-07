import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Toc from "@/components/Toc";
import CardRail from "@/components/CardRail";
import { FUNCTIONAL } from "@/lib/programs";
import { Arrow, Chevron, ExternalIcon, KakaoIcon, SectionHead, TextLink } from "@/components/ui";
import { Checklist, ExpandRow, HoursList, ProcessSteps, NoticeList, PriceSlot, ShortcutTiles, StepRow, TestTable, TierCard } from "@/components/blocks";
import { FIRST_VISIT_STEPS } from "@/lib/first-visit";
import { ThemeSwitch } from "@/components/ColorPreview";
import { ArticleBody, ArticleCard } from "@/components/Articles";
import PhotoSlotCard from "@/components/admin/PhotoSlotCard";
import HeroSlides from "@/components/HeroSlides";
import { ColumnCard } from "@/components/Columns";
import Splash from "@/components/Splash";
import type { Article } from "@/lib/articles";

/**
 * 디자인보드 — 2026-11-28 2차 디자인의 부품 기준. 개발 서버에서만 열린다 (운영 빌드에서는 404).
 * 화면에 쓰는 부품은 여기 있는 것과 같은 클래스(btn, link-line, card, rounded-card, PageHead)를 쓴다.
 */
export const metadata: Metadata = { title: "디자인보드", robots: { index: false, follow: false } };

/**
 * 포인트 색 시안 셋 (2026-12-04, 11-30 요청서 2-4). 값은 globals.css 와 같다. 대비는 WCAG 2 상대 휘도로 계산.
 * 잉크는 세 시안 공통: primary #1D2226 (흰 바탕 16.0) · secondary #3D4449 (9.9) · tertiary #5B636A (6.1)
 */
const THEME_SPECS = [
  {
    key: "navy",
    name: "네이비",
    brand: "#1F3A5F",
    accent: "#2B5A8C",
    panel: "#1F3A5F",
    tint: "#EAF0F7",
    ratios: ["흰 글자 / brand 11.49", "accent / 흰 바탕 7.13", "accent / tint 6.22", "흰 글자 / panel 11.49", "panel 강조 #B4CBE6 / panel 6.91"],
  },
  {
    key: "warmgray",
    name: "웜그레이",
    brand: "#575049",
    accent: "#6B5D50",
    panel: "#575049",
    tint: "#F1EEE9",
    ratios: ["흰 글자 / brand 7.93", "accent / 흰 바탕 6.35", "accent / tint 5.49", "흰 글자 / panel 7.93", "panel 강조 #E3D6C6 / panel 5.55"],
  },
  {
    key: "mint",
    name: "민트 (청록)",
    brand: "#17767D",
    accent: "#12666C",
    panel: "#DFF3EF",
    tint: "#E3F3F1",
    ratios: ["흰 글자 / brand 5.36", "accent / 흰 바탕 6.47", "accent / tint 5.84", "잉크 #1D2226 / panel 13.9", "panel 강조 #12666C / panel 5.79"],
  },
] as const;

const SAMPLE_NOTICES = [
  { category: "이벤트", title: "혈당 CGM 50% 이벤트", link: "" },
  { category: "보드 견본", title: "보드 견본 — 주소가 있는 소식", link: "/design-board" },
];

/** 글자 단계 — globals.css 의 @utility 와 같은 값 (2026-12-05 G1, design-1205.md 4절) */
const TYPE_SCALE = [
  ["text-display", "display — 홈 첫 화면 제목", "56 / 34 · 800 · 1.2"],
  ["text-h1", "h1 — 하위 쪽 제목", "44 / 30 · 800 · 1.25"],
  ["text-h2", "h2 — 구간 제목", "36 / 26 · 800 · 1.25"],
  ["text-h3", "h3 — 카드 · 단계 제목", "21 / 18 · 700 · 1.4"],
  ["text-lead", "lead — 제목 아래 한두 줄", "19 / 17 · 700(문단은 500) · 1.7"],
  ["text-body-16", "body — 긴 본문", "17 / 16 · 500 · 1.75"],
  ["text-body", "body 16 — 카드 설명", "16 · 500 · 1.5"],
  ["text-small", "small — 보조 · 라벨 (이보다 작게 쓰지 않음)", "14 · 500 · 1.5"],
] as const;

/** 글 부품 견본 — 보드 안에서만 쓴다 (사이트 글 아님) */
const BOARD_ARTICLE: Article = {
  slug: "board-sample",
  title: "보드 견본 — 글 제목",
  category: "검사",
  date: "2026-12-04",
  summary: "보드 견본 — 글 요약 한 줄.",
  body: ["보드 견본 — 첫 문단.\n문단 안 줄 나눔은 PC 에서만 줄을 바꿉니다.", "보드 견본 — 둘째 문단."],
};

export default function DesignBoard() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <PageHead crumbs={[{ label: "디자인보드" }]} title="웰케어 디자인보드" desc="디자인 디벨롭 G1 기준 (2026-12-05) — 컨테이너 · 글자 단계 · 구간 머리, 색 시안 셋, 새 부품" />
      <div className="wrap flex flex-col gap-16 pb-section">
        <section className="flex flex-col gap-5">
          <h2 className="text-h2">컨테이너 · 글 단</h2>
          <p className="text-body text-secondary">
            사이트 전체 컨테이너 하나(`wrap`): 내용 폭 최대 1200px, 좌우 여백 20(모바일) · 32(768 이상) · 40(1024 이상). 머리말 로고 · 바닥글 · 홈 모든 구간 · 하위 쪽 첫머리가 같은 왼쪽 선에 섭니다. 첫 화면 사진과 큰 면의 바탕만 화면 끝까지. 긴 글 단은 `max-w-text` 760px.
          </p>
          <div className="relative rounded-card border border-dashed border-line-muted bg-paper py-6">
            <div className="flex flex-col gap-3 border-x-2 border-accent bg-white px-4 py-5">
              <span className="text-small font-semibold text-accent">컨테이너 1200 (이 흰 칸 = 지금 화면의 내용 폭)</span>
              <div className="max-w-text rounded-sm bg-tint px-4 py-3 text-small text-primary">글 단 760 — 하위 쪽 긴 글, 홈 병원 소개 두 문단</div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">글자 단계 (PC / 모바일)</h2>
          <ul className="card flex flex-col divide-y divide-line px-6 md:px-8">
            {TYPE_SCALE.map(([cls, name, spec]) => (
              <li key={cls} className="grid gap-2 py-5 md:grid-cols-[220px_minmax(0,1fr)] md:items-baseline md:gap-8">
                <span className="flex flex-col text-small text-secondary">
                  <code className="font-semibold text-accent">{cls}</code>
                  {spec}
                </span>
                <span className={`${cls} text-primary`}>{name}</span>
              </li>
            ))}
          </ul>
          <p className="text-small text-secondary">보조 글자도 바탕 대비 4.5 이상(secondary 9.9 · tertiary 6.1). 한 줄을 맞추려고 글자를 줄이거나 말줄임하지 않고, 한글은 낱말 단위로 줄을 바꿉니다(word-break: keep-all).</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">구간 머리 (SectionHead)</h2>
          <p className="text-body text-secondary">h2 + 글자 링크(포인트 색 + 꺾쇠, 외부면 새 창 표시). 홈은 가운데 정렬(제목 아래 링크), 하위 쪽은 왼쪽 제목 · 오른쪽 끝 링크. 작은 머리(accent · 14 · 700)는 원문이 있을 때만. 글자 링크 상태는 아래 &lsquo;소개 블록 · 글자 링크&rsquo; 구획.</p>
          <div className="flex flex-col gap-10 rounded-card border border-line bg-white p-6 md:p-8">
            <SectionHead align="center" title="가운데(홈)" link={{ href: "/about/doctors", label: "의료진 소개" }} />
            <SectionHead title="왼쪽(하위 쪽 기본)" link={{ href: "/about/doctors", label: "의료진 소개" }} />
            <SectionHead eyebrow="보드 견본 — 작은 머리" title="오시는 길" link={{ href: "https://map.naver.com", label: "네이버지도 길찾기", external: true }} />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">첫 화면 (HeroSlides · 2026-12-06 레퍼런스 적용)</h2>
          <p className="text-body text-secondary">
            사진만 크게 — 사진 위에 글 · 막이 없습니다. 병원 실사가 한 장 7초, 오른쪽에서 왼쪽으로 열리는 가림막 1.4초(곡선 cubic-bezier(0.16, 1, 0.3, 1))로 바뀌고 장마다 1.08 → 1 확대 해제.
            사진 아래 공간 안내 줄(번호 + 공간 이름)은 대표 지적으로 없앴습니다(12-06). 멈춤 버튼(44, 흰 원 + 먹색 그림)만 사진 왼쪽 아래 모서리에 둡니다.
            움직임 줄이기 설정에서는 자동 넘김 · 멈춤 버튼 · 가림막이 없고 첫 장만 보입니다. PC 사진 높이 = 화면 − 머리말, 모바일 = 화면 높이의 58%.
          </p>
          <div className="overflow-hidden rounded-card border border-line">
            <HeroSlides
              slides={[
                { src: "/photos/home/hero.jpg", alt: "", pos: "62% 50%" },
                { src: "/photos/space/lounge-bar.jpg", alt: "", pos: "42% 50%" },
                { src: "/photos/space/lounge-bench.jpg", alt: "" },
              ]}
              className="h-[420px]"
            />
          </div>
          <span className="text-small font-semibold text-secondary">멈춤 버튼 상태 — 기본 · 마우스 올림 · 초점 · 다시 재생</span>
          <div className="flex flex-wrap items-center gap-6 rounded-card bg-paper p-5 [&_.hero-toggle]:static">
            <button type="button" className="hero-toggle" aria-label="보드 견본 — 멈춤 버튼 기본">
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                <rect x="3" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
                <rect x="8.6" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
              </svg>
            </button>
            <button type="button" className="hero-toggle border-ink! bg-white!" aria-label="보드 견본 — 마우스 올림">
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                <rect x="3" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
                <rect x="8.6" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
              </svg>
            </button>
            <button type="button" className="hero-toggle outline-2 outline-offset-2 outline-ink" aria-label="보드 견본 — 초점">
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                <rect x="3" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
                <rect x="8.6" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
              </svg>
            </button>
            <button type="button" className="hero-toggle" aria-label="보드 견본 — 다시 재생">
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                <path d="M4 2.4v9.2a.5.5 0 0 0 .76.43l7.4-4.6a.5.5 0 0 0 0-.85l-7.4-4.6A.5.5 0 0 0 4 2.4Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">소개 블록 · 글자 링크 (TextLink)</h2>
          <p className="text-body text-secondary">첫 화면 사진 아래 가운데 블록: 작은 머리(accent 14 · 600) → 제목(display, 700) → 글자 링크 둘. 상자형 버튼 대신 포인트 색 글자 + 꺾쇠(외부면 새 창 표시). 위아래 여백 PC 128 · 태블릿 96 · 모바일 64.</p>
          <p className="text-body text-secondary">등장(한 번): 모바일은 열자마자, PC 는 블록이 화면에 25% 들어오면 작은 머리(0.8초) → 제목 어절이 가림막 밖으로(1초, 어절 간격 0.07초) → 글자 링크(0.5초 뒤) 순서로 나타납니다. 홈 소개 블록(.intro)에만 걸려 있어 이 견본은 정지 상태입니다.</p>
          <div className="flex flex-col items-center rounded-card border border-line px-5 py-16 text-center">
            <p className="text-small font-semibold text-accent">보드 견본 — 작은 머리</p>
            <p className="mt-4 text-display text-primary">보드 견본 제목이 들어가는 자리</p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-1">
              <TextLink size="lg" link={{ href: "#", label: "큰 글자 링크" }} />
              <TextLink size="lg" link={{ href: "https://example.com", label: "외부 링크", external: true }} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-2 rounded-card border border-line p-6">
            <TextLink link={{ href: "#", label: "기본(16)" }} />
            <a href="#" data-demo="hover" className="tlink inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-body font-bold text-accent">
              <span className="tlink-label">마우스 올림 = 밑줄이 왼쪽부터 + 꺾쇠 3px</span>
              <Chevron className="tlink-arrow" />
            </a>
            <TextLink link={{ href: "#", label: "초점 = 2px 먹색 테두리" }} className="outline-2 outline-offset-2 outline-ink" />
            <TextLink size="lg" link={{ href: "#", label: "큰 것(18)" }} />
          </div>
          <p className="text-small text-secondary">글자 링크 상태: 기본 = 포인트 색 700 + 꺾쇠. 마우스 올림 · 키보드 초점 = 밑줄이 왼쪽에서 오른쪽으로 0.4초(cubic-bezier(0.16, 1, 0.3, 1)) 동안 그려지고 꺾쇠가 3px 오른쪽으로. 외부 링크 아이콘은 움직이지 않습니다. 초점은 2px 먹색 테두리도 함께. 움직임 줄이기에서는 밑줄만 바로 나타납니다. 타일 · 소식 줄처럼 줄 전체가 링크면 줄에 올렸을 때 안의 글자 링크가 같은 반응을 합니다(.tlink-host).</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">바로 가기 타일 (ShortcutTiles)</h2>
          <p className="text-body text-secondary">PC(1024 이상): 화면 반반 타일 — 한쪽은 가장자리까지 꽉 찬 실사, 다른 쪽은 흰 바탕 가운데 글(이름 28 · 700 → 포인트 색 &lsquo;자세히 보기&rsquo; → 한 줄), 좌우 번갈아, 높이 화면 폭의 38%(420~600). 1024 미만: 작은 사진(88)이 붙은 가는 선 줄 목록 + 꺾쇠. 타일 전체가 링크 하나(마우스 올림 = 링크 밑줄, 초점 = 2px 먹색 테두리). 사진이 비면 같은 자리를 단색 면으로.</p>
          <p className="text-body text-secondary">효과(PC 만, 스크롤 연동): 타일이 화면에 들어오는 동안 사진 칸이 아래에서 위로 열리고(가림막 38% → 0) 사진은 1.12 → 1 로 확대 해제, 칸을 지나는 동안 사진이 칸 안에서 −4% → 4% 로 천천히 움직입니다(사진 층은 칸보다 위아래 6% 큼). 글은 움직이지 않습니다. 스크롤에 붙어 움직이는 효과라 진행은 고르게(linear) 둡니다. 스크롤 연동을 지원하지 않는 브라우저와 움직임 줄이기에서는 처음부터 끝 상태입니다.</p>
          <div className="overflow-hidden rounded-card border border-line max-lg:px-5">
            <ShortcutTiles
              className="max-lg:border-t-0"
              items={[
                { title: "진료 분야", desc: "기본 — 사진 왼쪽, 글 오른쪽", href: "#", photo: { src: "/photos/space/consult-1.jpg", alt: "" } },
                { title: "웰케어 라이프", desc: "둘째 — 좌우가 바뀌고, 외부 링크는 새 창 표시", href: "https://example.com", external: true, photo: { src: "/photos/space/life-kitchen.jpg", alt: "" } },
                { title: "사진 빈 자리", desc: "관리자에서 비우면 같은 자리를 단색 면으로", href: "#" },
              ]}
            />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">단계 줄 (번호 열형)</h2>
          <div className="rounded-card border border-line bg-white p-6 md:p-8">
            <StepRow steps={FIRST_VISIT_STEPS.map(({ icon, title, desc }) => ({ icon, title, desc }))} />
          </div>
          <p className="text-small text-secondary">열마다 위 가는 선 + 번호 01~05(accent 15 · 700) + 선 아이콘 24(원 배경 없음) + 단계 제목 + 한 줄(lib/first-visit.ts 원고). PC 다섯 열, 1024 미만은 세로 목록(왼쪽 번호). 누르는 곳이 아니라 hover · 초점 상태는 없습니다.</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">쪽 안 목차 (G2 · 진료 분야 상세)</h2>
          <div className="grid gap-8 rounded-card border border-line bg-white p-6 md:grid-cols-[240px_minmax(0,1fr)] md:p-8">
            <Toc
              items={[
                { id: "board-toc-a", label: "이런 증상이 있으신가요?" },
                { id: "board-toc-b", label: "알아보기" },
                { id: "board-toc-c", label: "진단과 치료" },
                { id: "board-toc-d", label: "자주 묻는 질문" },
              ]}
            />
            <p className="text-small text-secondary">
              PC(1024 이상) 왼쪽 240px, sticky. 지금 읽는 구간 = 굵게 + 왼쪽 2px accent 막대(현재 위치 표시), 나머지 = secondary + 연한 2px 선. 마우스 올림 = accent 글자, 초점 = 2px 먹색 테두리. 모바일은 목차 없이 한 단. 실제 있는 구간만 넣습니다.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">소식 줄 목록 · 진료시간 목록</h2>
          <NoticeList notices={SAMPLE_NOTICES} />
          <p className="text-small text-secondary">줄 전체가 링크. 오른쪽 글자는 늘 accent, 마우스 올림 = 제목 accent · 오른쪽 글자 밑줄, 초점 = 2px 먹색 테두리. 주소가 비면 &lsquo;카카오톡으로 문의하기&rsquo;(새 창), 있으면 &lsquo;자세히 보기&rsquo;.</p>
          <div className="grid gap-5 lg:grid-cols-12">
            <HoursList className="lg:col-span-5" />
            <p className="text-small text-secondary lg:col-span-7">진료시간 목록: 요일 왼쪽(secondary) · 시간 오른쪽 20/600 고정폭 숫자, 줄 사이 가는 선. 전화는 홈 오시는 길 구간 가운데에 큰 글자(56/300, 모바일 40)로 따로 둡니다.</p>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">포인트 색 시안 셋</h2>
          <p className="text-body text-secondary">
            사이트 전체는 PC 왼쪽 아래 &lsquo;색 시안&rsquo; 버튼(모바일은 머리말 아래 오른쪽 &lsquo;색&rsquo;)이나 주소 뒤 ?color=navy · warmgray · mint 로 바꿉니다. 고른 값은 이 브라우저에 남습니다.
            큰 면(panel: 진료시간 판 · 머리 띠 · 진료 흐름 띠 · 5P 띠 · 사진 없는 카드)과 버튼 색(brand)은 따로입니다 — 네이비 · 웜그레이는 진한 면, 민트는 옅은 민트 면 + 잉크 글자이고 청록은 버튼 · 링크 · 작은 강조에만 씁니다.
          </p>
          <div className="grid gap-5 lg:grid-cols-3">
            {THEME_SPECS.map((t) => (
              <div key={t.key} data-theme={t.key} className="flex flex-col gap-5 rounded-card border border-line bg-white p-6">
                <h3 className="text-h3 text-primary">{t.name}</h3>
                <ul className="grid grid-cols-4 gap-2 text-label text-secondary">
                  {[
                    ["brand", t.brand],
                    ["accent", t.accent],
                    ["panel", t.panel],
                    ["tint", t.tint],
                  ].map(([k, hex]) => (
                    <li key={k} className="flex flex-col gap-1.5">
                      <span className="h-10 rounded-sm border border-line" style={{ background: hex }} />
                      {k}
                      <br />
                      {hex}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  <span className="btn btn-brand">주 행동<Arrow /></span>
                  <span className="btn">기본<Arrow /></span>
                </div>
                <div className="flex flex-col gap-3 rounded-card bg-panel p-5">
                  <span className="text-lead text-on-panel">큰 면 · 진료시간 판</span>
                  <span className="text-small font-semibold text-on-panel-accent">면 위 강조 글자</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="btn btn-panel-cta">면 위 주 버튼<Arrow /></span>
                    <span className="btn btn-onpanel">면 위 보조</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 rounded-card bg-paper p-5">
                  <span className="text-lead text-primary">카드 면</span>
                  <span className="text-body text-secondary">설명 글</span>
                  <span className="text-small font-semibold text-accent">강조 링크 →</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip rounded-sm">칩</span>
                  <span className="link-line text-small">보조 링크<Arrow /></span>
                </div>
                <ul className="flex flex-col gap-1 border-t border-line pt-4 text-caption text-secondary">
                  {t.ratios.map((r) => (
                    <li key={r}>{r} : 1</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-small text-secondary">
              색 시안 전환 버튼 (확인용, 환경변수 NEXT_PUBLIC_COLOR_PREVIEW=0 이면 숨김). PC 는 왼쪽 아래 작은 알약. 모바일은 머리말 바로 아래 오른쪽 &lsquo;색&rsquo; 버튼 하나로 접혀 있다가 누르면 아래 묶음이 펼쳐지고, 고르면 다시 접힙니다. 선택 = brand 바탕 흰 글자, 마우스 올림 = tint, 초점 = 2px 먹색 테두리.
            </p>
            <ThemeSwitch current="navy" className="flex self-start" />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">머리말 드롭다운</h2>
          <p className="text-body text-secondary">
            주 메뉴에 마우스를 올리거나 키보드 초점이 가면 그 메뉴 바로 아래에 하위 메뉴만 내려옵니다(1024px 이상). 지금 쪽은 강조색 + 아래 2px 선. 다른 사이트(웰케어 라이프)는 새 창 표시.
          </p>
          <div className="flex flex-wrap items-start gap-10 rounded-card border border-line bg-white p-8 pb-10">
            <div className="flex flex-col gap-2">
              <span className="relative px-3 py-2 text-body font-semibold text-accent">
                특수 프로그램
                <span aria-hidden className="absolute inset-x-3 bottom-0 h-[2px] bg-accent" />
              </span>
              <ul className="flex min-w-[240px] flex-col rounded-card border border-line bg-white p-2 text-body text-primary">
                <li className="flex min-h-[44px] items-center rounded-sm px-3 font-semibold text-accent">HBOT 고압산소치료 (지금 쪽)</li>
                <li className="flex min-h-[44px] items-center rounded-sm bg-tint px-3 text-accent">TMS 경두개자기자극치료 (마우스 올림 · 초점)</li>
                <li className="flex min-h-[44px] items-center rounded-sm px-3">PBM 광생체조절치료</li>
                <li className="flex min-h-[44px] items-center gap-2 rounded-sm px-3">
                  웰케어 라이프
                  <ExternalIcon />
                </li>
              </ul>
            </div>
            <span className="px-3 py-2 text-body font-semibold text-primary">상담 및 예약 (기본)</span>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">진료 분야 쪽 부품 (작업 B)</h2>
          <p className="text-body text-secondary">증상 체크 목록 · 검사 표 · 진료 흐름. 검사 표는 검사 방법 · 준비 사항 · 결과 안내 · 비용 중 값이 있는 행만 눌러 펼칩니다(+ 표시). 값이 없는 행은 펼침 없이 글만.</p>
          <div className="rounded-card bg-sand p-6">
            <Checklist items={["충분히 자도 아침부터 피곤해요", "오후만 되면 기운이 떨어지고 집중이 흐려져요"]} />
          </div>
          <div className="rounded-card border border-line bg-white p-6">
            <TestTable
              rows={[
                { slug: "board-open", name: "펼침 있는 행", desc: "검사 방법 · 결과 안내가 있는 행. 눌러서 펼칩니다.", detail: [{ label: "결과 안내", text: "관리자 입력값" }], cost: [] },
                { slug: "board-plain", name: "펼침 없는 행", desc: "상세 값이 없으면 펼침 표시도 없습니다.", detail: [], cost: [] },
              ]}
            />
          </div>
          <p className="text-small font-semibold text-secondary">과정 · 순서 카드(ProcessSteps) — 특수 프로그램 치료 과정 · 작용 기전. 진료 흐름 띠(FlowBand)는 2026-12-06 중복으로 삭제</p>
          <ProcessSteps steps={[{ title: "보드 견본 — 첫 단계" }, { title: "보드 견본 — 둘째 단계, 두 줄로 이어지는 긴 단계 이름 자리" }, { title: "보드 견본 — 셋째 단계" }, { title: "보드 견본 — 넷째 단계" }]} />
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">검진 카드 · 문의 양식 칸 (작업 C)</h2>
          <p className="text-body text-secondary">
            검진 카드: 첫 단계는 포함 검사 전체(·), 둘째부터는 앞 단계 한 줄 + &lsquo;+ 추가 검사&rsquo;만. 비용 칸은 값이 있을 때만. 진한 머리 띠(BandHead)는 /functional · /checkup 쪽에서 봅니다.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <TierCard n="01" name="첫 단계 카드" en="BASIC" tests={["검사 하나", "검사 둘"]} desc="한 줄 설명" cost={[]} />
            <TierCard n="02" name="둘째 단계 카드" en="NEXT" base="첫 단계 전체" tests={["추가 검사 하나"]} desc="한 줄 설명" cost={[{ kind: "비급여", label: "보기", value: "관리자 입력값" }]} />
          </div>
          <div className="grid gap-5 rounded-card border border-line bg-white p-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="board-ok" className="text-body font-semibold text-primary">기본 칸</label>
              <input id="board-ok" className="w-full rounded-sm border border-line bg-white px-4 py-3 text-body-16 outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30" defaultValue="초점 = 브랜드색 테두리 + 옅은 고리" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="board-err" className="text-body font-semibold text-primary">오류 칸</label>
              <input id="board-err" aria-invalid className="w-full rounded-sm border border-[#b4453a] bg-white px-4 py-3 text-body-16 outline-none" defaultValue="잘못된 값" />
              <p className="text-small text-[#9c3a30]">칸 바로 아래 오류 문구 (흰 바탕 대비 6.9)</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">홈 칼럼 카드 (ColumnCard · 2026-12-06)</h2>
          <p className="text-body text-secondary">
            네이버 블로그 정보 글 최신 3개. 사진(네이버 썸네일, PC 4:3 · 768 미만 96 정사각 왼쪽) · 분류(accent 14) · 제목(h3, 원문 그대로) · 날짜. 누르면 새 창. 마우스 올림은 제목 색만. 사진 없는 글은 옅은 면.
          </p>
          <ul className="grid gap-6 md:grid-cols-3">
            <li>
              <ColumnCard post={{ title: "보드 견본 — 칼럼 제목이 두세 줄까지 이어지는 자리, 원문 그대로 보입니다", href: "#", date: "2026.12.06", category: "기능의학 검사", thumb: "/photos/space/consult-2.jpg" }} />
            </li>
            <li className="[&_.text-h3]:text-accent">
              <ColumnCard post={{ title: "마우스 올림 — 제목 accent", href: "#", date: "2026.12.06", category: "장 건강·다이어트", thumb: "/photos/space/lounge-1.jpg" }} />
            </li>
            <li>
              <ColumnCard post={{ title: "사진 없는 글 — 같은 자리 옅은 면", href: "#", date: "2026.12.06", category: "만성피로·불면" }} />
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">소식 · 칼럼 글 카드 · 글 본문 (작업 E)</h2>
          <p className="text-body text-secondary">
            content/data/articles.json 에 글이 생기면 /news(분류 탭: 전체 · 증상 · 검사 · 용어 · 생활) 와 /news/&lt;slug&gt; 가 열립니다. 아래 글은 이 보드 안에서만 쓰는 견본입니다.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            <ArticleCard article={BOARD_ARTICLE} href="#board-article" />
          </div>
          <div id="board-article" className="rounded-card border border-dashed border-line-muted pt-10">
            <ArticleBody article={BOARD_ARTICLE} headingAs="h2" />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">관리자 사진 자리 카드 (작업 F)</h2>
          <p className="text-body text-secondary">
            /admin/photos 의 카드. 기본 · 저장 전 미리보기 · 올리는 중 · 오류 · 빈 자리. 고른 사진은 브라우저에서 긴 변 2400px · JPEG 로 줄여 미리 보이고, [저장]을 눌러야 올라갑니다. 견본은 저장 버튼이 동작하지 않습니다.
          </p>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(
              [
                ["default", "기본 — 지금 사진", "/photos/space/lounge-2.jpg", "창가 자리가 이어진 웰케어클리닉 라운지", true],
                ["preview", "저장 전 미리보기", "/photos/space/consult-3.jpg", "창가 책상과 소파가 놓인 웰케어클리닉 진료실", false],
                ["saving", "올리는 중", "/photos/space/exam-3.jpg", "창가에 검사 의자와 모니터가 놓인 웰케어클리닉 검사실", false],
                ["error", "오류 — 고른 사진 · 입력은 그대로", "/photos/space/care-1.jpg", "침대 두 개와 수액 거치대가 놓인 웰케어클리닉 회복실", false],
                ["empty", "빈 자리 — 단색 면으로 보임", "", "", true],
              ] as const
            ).map(([demo, title, src, alt, optional]) => (
              <li key={demo}>
                <PhotoSlotCard demo={demo} title={title} page="보드 견본" src={src} alt={alt} optional={optional} />
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">펼치기 행 · 비용 칸</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-card border border-line bg-white px-6">
              <ExpandRow title="접힘 — 검사 이름">
                <p>눌러서 펼칩니다.</p>
              </ExpandRow>
              <ExpandRow title="펼침 — 검사 이름" open>
                <p>무엇을 보는 검사인지 · 준비 사항 · 결과 안내 방식이 이 안에 들어갑니다. 접혀 있어도 글은 화면 코드에 있어 검색에 읽힙니다.</p>
              </ExpandRow>
            </div>
            <div className="flex flex-col gap-3">
              <PriceSlot
                prices={[
                  { kind: "비급여", label: "보기 항목", value: "관리자 입력값" },
                  { kind: "외국인", label: "보기 항목", value: "관리자 입력값" },
                ]}
              />
              <p className="text-small text-secondary">비용 칸은 관리자에서 값을 넣을 때만 보입니다(값이 비면 칸을 그리지 않음). 구분 표시: 급여 · 비급여 · 외국인.</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">버튼 (모서리 12, 최소 높이 48 · 큰 버튼 56)</h2>
          <div className="card flex flex-wrap items-center gap-3 p-8">
            <span className="btn btn-brand">주 행동<Arrow /></span>
            <span className="btn btn-solid">보조<Arrow /></span>
            <span className="btn">기본<Arrow /></span>
            <span className="btn btn-kakao"><KakaoIcon />카카오톡으로 예약하기<Arrow /></span>
            <span className="link-line text-small">보조 링크<Arrow /></span>
            <span className="btn btn-lg btn-brand">큰 버튼<Arrow /></span>
            <span className="btn btn-sm btn-kakao font-semibold"><KakaoIcon size={18} />작은 버튼(머리말)</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-card bg-brand p-8">
            <span className="btn btn-white">사진·어두운 면 위<Arrow /></span>
            <span className="btn btn-ondark">어두운 면 위 보조<Arrow /></span>
          </div>
          <p className="text-small text-secondary">상태: 마우스 올림 = 한 단계 진한 바탕, 초점 = 2px 먹색 테두리(2px 띄움). 비활성은 쓰지 않는다. 모서리는 카카오 버튼을 포함해 모두 12(--radius-btn), 글자 16 · 600(큰 버튼 17), 여백 12 · 24(큰 버튼 16 · 28). 알약 모양은 원형 조작 버튼에만 쓴다. 작은 버튼(btn-sm)은 높이 40 · 글자 14 · 여백 8 · 16, 머리말 카카오톡 상담에만.</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">카드 · 사진</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="card flex flex-col gap-2 p-6">
              <p className="text-lead">흰 카드</p>
              <p className="text-body text-secondary">모서리 18, 선 1px</p>
            </div>
            <div className="relative aspect-[4/3]">
              <Image src="/photos/space/lounge-2.jpg" alt="" fill sizes="33vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-2 rounded-card bg-tint p-6">
              <p className="text-lead">옅은 면</p>
              <p className="text-body text-secondary">예약 안내 · 첫 진료 안내 바탕</p>
            </div>
          </div>
          <p className="text-small text-secondary">사진 모서리 14 (자동). 카드 안 위쪽 사진은 media-flat 으로 빼고 카드가 깎는다.</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">첫 진입 인트로 (Splash · 2026-12-06 로고 영상 v2 연출)</h2>
          <p className="text-body text-secondary">
            이 탭에서 홈에 처음 들어올 때만 한 번 나옵니다(다른 쪽에서 들어오거나 새로고침하면 없음, 움직임 줄이기 설정이면 없음). 어두운 바탕(#0E1317) 가운데 W 마크가 크게: 가는 네온 선이 먼저 그려지고 → 실제 로고 리본이 뒤따라 채워지고 → 둘레에 은은한 청록 빛 → W 가 작아지며 위로, 아래에 &lsquo;웰케어의원&rsquo;과 로고의 &lsquo;WellCare Clinic&rsquo; 글자가 가운데에서 양옆으로 드러나고 → 전체가 위로 걷히며 첫 화면이 드러납니다.
            로고는 원본 그림 그대로를 잘라 씁니다(마크 · 글자판, 어두운 바탕용 흰 글자판). 네온 빛은 이 인트로 안에서만 씁니다. 건너뛰기 버튼은 없습니다(12-06 대표 지시). 아무 곳 클릭 · Esc · Enter 로 바로 걷힙니다. 아래 견본은 걷히기 전 끝 상태이고 &lsquo;다시 보기&rsquo;로 재생합니다.
            크기: 처음 W 폭 = 화면 폭 78%(최대 800, 화면 높이 이내), 끝 W = 0.733 배, 한글 = 그 10%(40~84px, Pretendard 700), 영문 글자판 높이 = 4.5%(18~38px).
          </p>
          <Splash demo />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-t border-line-strong text-left text-body">
              <thead>
                <tr className="border-b border-line text-small text-secondary">
                  <th className="py-3 pr-4 font-semibold">시간(초)</th>
                  <th className="py-3 pr-4 font-semibold">무엇이</th>
                  <th className="py-3 font-semibold">값</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0 ~ 0.2", "어두운 바탕만", "화면 전체(머리말 위까지), #0E1317"],
                  ["0.2 ~ 1.3", "가운데 큰 W 에 네온 선 그리기", "선 #A6F5EA · 굵기 2.2(마크 좌표) · 청록 빛 번짐"],
                  ["0.35 ~ 1.45", "실제 로고 리본이 뒤따라 채워짐", "W 가운데 선을 굵기 72 로 그린 마스크가 열림"],
                  ["1.35 ~ 1.55", "원본 마크로 겹쳐 바뀜", "마스크 없는 원본 그림(끝 상태 = 원본 그대로)"],
                  ["1.45 ~ 1.75", "네온 선 사라짐", "투명도 1 → 0"],
                  ["1.4 ~ 1.9", "W 둘레 청록 빛", "번짐 0 → W 폭의 2.75%(800 에서 22px), 투명도 0.4. 깜빡임 없음"],
                  ["1.8 ~ 2.4", "W 가 작아지며 위로", "1.364 배 → 1 배(= 처음의 0.733 배), 아래 묶음 높이의 절반만큼 위로"],
                  ["2.05 ~ 2.6", "‘웰케어의원’", "가운데에서 양옆으로 드러나며 16px 올라옴"],
                  ["2.3 ~ 2.8", "‘WellCare Clinic’(로고 글자판)", "가운데에서 양옆으로"],
                  ["2.95 ~ 3.65", "전체가 위로 걷힘", "동시에 첫 화면 사진 열림 시작, 첫 장 7초도 이때부터"],
                ].map(([t, what, v]) => (
                  <tr key={t} className="border-b border-line">
                    <td className="py-3 pr-4 font-semibold tabular-nums text-primary">{t}</td>
                    <td className="py-3 pr-4 text-primary">{what}</td>
                    <td className="py-3 text-secondary">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">움직임</h2>
          <p className="text-body text-secondary">카드 자동 넘김: 화면에 보일 때 5초마다 한 칸, 끝에서는 첫 칸으로 돌아갑니다. 마우스 올림·키보드 초점·화면을 벗어난 상태에서는 잠시 멈춥니다. 움직임 줄이기 설정에서는 자동 넘김을 끕니다.</p>
          <div className="overflow-hidden rounded-card bg-brand p-6">
            <CardRail label="자동 넘김 예시">
              {FUNCTIONAL.map((p) => (
                <li key={p.slug} className="w-[80vw] max-w-[320px] shrink-0 snap-start py-3 sm:w-[var(--card-w)]">
                  <a href={p.href} className="card flex min-h-[180px] flex-col justify-center gap-3 p-6">
                    <h3 className="text-lead text-primary">{p.name}</h3>
                    <p className="text-body text-secondary">{p.summary}</p>
                  </a>
                </li>
              ))}
            </CardRail>
          </div>
          <p className="text-body text-secondary">쪽을 열 때 첫 제목 묶음만 한 번 나타납니다(8px, 0.45초, 0.05초 간격). 구간마다 걸리던 떠오르기, 카드 들썩임, 사진 확대, 반투명 흐림 면은 쓰지 않습니다(2026-12-06). 마우스 올림은 색과 면 단계만 바뀝니다(0.16초). 카드 넘김 버튼은 흰 면에 가는 선입니다.</p>
          <div className="flex flex-wrap items-center gap-5 rounded-card bg-sand p-8">
            <button type="button" aria-label="다음 카드 예시" className="flex size-12 items-center justify-center rounded-pill border border-line bg-white text-primary"><Arrow /></button>
            <span className="text-small text-secondary">카드 넘김 버튼 48, 마우스 올림 = tint 면</span>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-h2">2026-12-06 고급화 — 면 · 머리말 · 사진 줄</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="flex flex-col gap-2 rounded-card bg-sand p-6">
              <p className="text-lead">옅은 면 sand</p>
              <p className="text-body text-secondary">네이비 시안 #F5F3EE(따뜻한 중립). 본문 #3D4449 대비 8.9, accent #2B5A8C 대비 6.4, 보조 #5B636A 대비 5.5</p>
            </div>
            <div className="flex flex-col gap-2 rounded-card bg-paper p-6">
              <p className="text-lead">카드 면 paper</p>
              <p className="text-body text-secondary">네이비 시안 #F7F5F1. 가는 선 line #DCDAD5</p>
            </div>
            <div className="flex flex-col gap-2 rounded-card border border-line p-6">
              <p className="text-lead">머리말 · 바닥글</p>
              <p className="text-body text-secondary">머리말 높이 76(모바일 64), 메뉴 16 · 500, 로고 30(모바일 26). 바닥글은 어두운 바탕(잉크) + 흰 글, 진료시간 표 없음(메뉴의 진료시간 및 오시는 길 링크)</p>
            </div>
          </div>
          <p className="text-body text-secondary">진료 공간 사진 줄: 높이 하나(PC 440 · 태블릿 320 · 모바일 240)에 폭만 3:2 · 4:5 · 4:3 순서로 돌립니다. 바로 가기 카드는 PC 에서 짝수 칸을 40px 내립니다.</p>
          <div className="flex h-[200px] gap-5 overflow-hidden">
            <div className="relative aspect-[3/2] h-full shrink-0"><Image src="/photos/space/lounge-2.jpg" alt="" fill sizes="300px" className="object-cover" /></div>
            <div className="relative aspect-[4/5] h-full shrink-0"><Image src="/photos/space/consult-1.jpg" alt="" fill sizes="160px" className="object-cover" /></div>
            <div className="relative aspect-[4/3] h-full shrink-0"><Image src="/photos/space/life-kitchen.jpg" alt="" fill sizes="270px" className="object-cover" /></div>
          </div>
        </section>
      
      </div>
    </>
  );
}
