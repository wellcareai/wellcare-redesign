import Image from "next/image";
import CardRail from "@/components/CardRail";
import HomeColumns from "@/components/Columns";
import HeroSlides from "@/components/HeroSlides";
import IntroReveal from "@/components/IntroReveal";
import Splash from "@/components/Splash";
import { HoursList, LineBlock, NoticeList, ShortcutTiles, StepRow, type Shortcut } from "@/components/blocks";
import VisitMap from "@/components/VisitMap";
import { SectionHead, SubwayIcon, TextLink } from "@/components/ui";
import { CLINIC, NOTICES } from "@/lib/clinic";
import { DOCTORS } from "@/lib/doctors";
import { FIRST_VISIT_STEPS } from "@/lib/first-visit";
import { heroSlides as toHeroSlides } from "@/lib/hero";
import { FIRST_VISIT_HREF, LIFE_URL } from "@/lib/nav";
import { photo, photoList, photoOrNone } from "@/lib/photos";
import { DIRECTIONS_URL, SUBWAY } from "@/lib/visit";

/*
 * 홈 — 2026-12-04 11-30 병원 요청서 2-1 · 2-2 (TABLE 4·5·6). 일곱 구간, 한 화면에 한 메시지.
 * 1 첫 화면 → 2 바로 가기 카드 4 → 3 병원 소개(큰 제목 + 가운데 두 문단 + 공간 사진 넘겨 보기) → 4 첫 진료 5단계
 * → 5 의료진 → 6 소식(이벤트 · 공지) → 7 오시는 길.
 * 2026-12-06 레퍼런스(헬로웰, plan/ref-hellowell-1206.md) 적용: 사진만 큰 첫 화면 + 그 아래 가운데 소개 블록, 바로 가기는 반반 타일,
 * 구간 머리는 가운데 제목 + 포인트 색 글자 링크(SectionHead align="center"), 바탕은 전부 흰색, 상자형 버튼 대신 글자 링크.
 * 사진은 전부 content/data/photos.json(관리자 '사진 바꾸기')에서 온다 — 자리 id: home.hero(+ 목록 home.hero.more), home.shortcut.*, home.space, home.doctor.<slug>.
 */

/** 2. 바로 가기 — 한 줄은 요청서 문장에서만 (진료 분야 TABLE 22, 웰케어 라이프 TABLE 10 축약, 나머지는 하위 메뉴 이름) */
const SHORTCUTS: Shortcut[] = [
  { title: "진료 분야", en: "Functional Care", desc: "기능의학으로 접근하는 맞춤 예방 진료", href: "/functional", photo: photoOrNone("home.shortcut.functional") },
  { title: "웰케어 검진 프로그램", en: "Wellcare Checkup", desc: "웰케어 성인 · 어린이 · 맞춤 검진", href: "/checkup", photo: photoOrNone("home.shortcut.checkup") },
  { title: "특수 프로그램", en: "Special Program", desc: "HBOT · TMS · PBM · FMT", href: "/special/hbot", photo: photoOrNone("home.shortcut.special") },
  { title: "웰케어 라이프", en: "Wellcare Life", desc: "배운 것을 클래스로 직접 해 보는 같은 건물 4층 공간", href: LIFE_URL, external: true, photo: photoOrNone("home.shortcut.life") },
];

/** 4. 첫 진료 다섯 단계 — 이름 · 한 줄은 /consult/first-visit 과 같은 원고(lib/first-visit.ts)의 desc 첫 문장 */
const STEPS = FIRST_VISIT_STEPS.map(({ icon, title, desc }) => ({ icon, title, desc: desc.split(/(?<=[.。])\s/)[0] }));

/** 3. 진료 공간 사진 줄 — 높이는 하나(--rail-h), 폭만 3:2 · 4:5 · 4:3 으로 돌려 같은 크기가 줄지어 서지 않게(2026-12-06 고급화) */
const SPACE_RATIO = ["aspect-[3/2]", "aspect-[4/5]", "aspect-[4/3]"];

/** 첫 화면 사진 줄 — 첫 장은 자리 home.hero, 이어지는 장은 목록 home.hero.more(관리자 사진 바꾸기). 공간 이름 · 자르기 위치는 lib/hero.ts */
const heroSlides = toHeroSlides(photo("home.hero"), photoList("home.hero.more"));

/** 1-2. 소개 제목 어절 — 원문 "당신의 인생 오후를 함께합니다" 를 어절로만 나눈 것(등장 연출용) */
const HERO_TITLE = ["당신의", "인생", "오후를", "함께합니다"];

export default function Home() {
  return (
    <>
      {/* 0. 첫 진입 인트로 — 이 탭에서 홈에 처음 들어올 때만(lib/splash.ts). 그 밖에는 그려지지 않는다(display none) */}
      <Splash />

      {/*
       * 1. 첫 화면 — 사진만 크게(사진 위 글 · 막 없음). 병원 실사 넉 장이 가림막으로 바뀌고, 멈춤 버튼만 사진 왼쪽 아래 모서리(HeroSlides).
       * 2026-12-06 대표 "사진 밑에 순서 나오는 게 별로" → 사진 아래 공간 안내 줄을 없앴다.
       * PC 높이 = 화면 − 머리말이라 사진이 한 화면을 채운다(최소 480 · 최대 880).
       * 모바일은 사진이 화면 높이의 58%(최소 360) — 사진 아래로 소개 블록 제목이 첫 화면에 같이 보인다. 태블릿 60%.
       */}
      <HeroSlides slides={heroSlides} className="h-[max(360px,58svh)] md:h-[60svh] lg:h-[clamp(480px,calc(100svh-var(--header-h)),880px)]" />

      {/*
       * 1-2. 소개 블록(첫 화면의 아래 부분) — 가운데 정렬: 작은 머리(사이트 제목 원문) → h1 → 글자 링크 둘. 상자형 버튼 대신 포인트 색 글자 + 꺾쇠.
       * 블록이 화면에 들어올 때 한 번: 작은 머리 → 제목 어절 → 링크 순으로 나타난다(globals.css "효과 넷" 3, PC 시작 시점은 IntroReveal).
       * 문단은 두지 않는다 — 소개 원문은 3구간(병원 소개)에 있다(같은 말 두 번 금지).
       */}
      <IntroReveal labelledBy="home-title" className="wrap flex flex-col items-center py-20 text-center md:py-28 lg:pt-40 lg:pb-36">
        <p className="intro-rise label-en text-primary">Preventive &amp; Functional Medicine</p>
        <p className="intro-rise mt-2 text-small text-secondary">선정릉역 예방의학 · 기능의학 클리닉</p>
        {/*
         * 제목 등장(한 번): 어절 하나가 가림막 하나라 줄이 어디서 바뀌어도 어긋나지 않는다(모바일은 '오후를' 뒤에서 줄바꿈).
         * 화면 낭독기에는 원문 한 문장만 읽힌다(보이는 어절은 aria-hidden).
         */}
        <h1 id="home-title" className="mt-6 text-display text-primary">
          <span className="sr-only">당신의 인생 오후를 함께합니다</span>
          <span aria-hidden>
            {HERO_TITLE.map((w, i) => (
              <span key={w}>
                <span className="intro-word">
                  <span style={{ ["--d" as string]: `${0.12 + i * 0.07}s` }}>{w}</span>
                </span>
                {i === 2 ? <br className="sm:hidden" /> : null}
                {i < HERO_TITLE.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        </h1>
        <div className="intro-rise mt-10 flex flex-wrap justify-center gap-x-10 gap-y-1 md:mt-12" style={{ ["--d" as string]: "0.5s" }}>
          <TextLink size="lg" link={{ href: FIRST_VISIT_HREF, label: "첫 진료 안내" }} />
          <TextLink size="lg" link={{ href: CLINIC.kakaoChat, label: "상담 예약", external: true }} />
        </div>
      </IntroReveal>

      {/* 2. 바로 가기 — PC 반반 타일(꽉 찬 실사 + 가운데 글, 좌우 번갈아), 1024 미만은 작은 사진이 붙은 가는 선 줄 목록 */}
      <section aria-labelledby="home-shortcuts" className="max-lg:wrap">
        <h2 id="home-shortcuts" className="sr-only">
          바로 가기
        </h2>
        <ShortcutTiles items={SHORTCUTS} />
      </section>

      {/* 3. 병원 소개 — 가운데 큰 제목 + 두 문단(TABLE 5·6 원문, 단 760) + 진료 공간 넘겨 보기(높이 하나에 폭 셋) */}
      <section aria-labelledby="home-intro">
        <div className="wrap flex flex-col items-center gap-8 py-section md:gap-10 lg:gap-16">
          <p className="reveal label-en -mb-4 text-primary md:-mb-6 lg:-mb-10">About Wellcare</p>
          <h2 id="home-intro" className="reveal text-center text-display text-primary">
            {/* 모바일은 쉼표 뒤에서 줄을 바꾼다(글자는 그대로). PC 는 한 줄 */}
            아프기 전에, <br className="md:hidden" />내 몸을 먼저 살핍니다
          </h2>
          <div className="reveal flex max-w-text flex-col gap-6 text-center text-[19px] font-medium leading-[1.75] tracking-[-0.01em] text-secondary md:text-[20px]">
            <LineBlock
              lines={[
                "웰케어클리닉은 건강하고 아름다운 삶을 위한 예방의학 클리닉입니다.",
                "아직 질병은 아니지만 피로 · 수면 · 소화 · 체중 등 여러 불편을 겪는 분들의",
                "임상 데이터와 생체 데이터를 함께 분석해, 한 사람에게 맞는 영양 진료와 항노화 진료를 설계합니다.",
              ]}
            />
            <LineBlock
              lines={["치료보다 조기 발견, 조기 발견보다 예방.", "웰케어클리닉이 진료에서 가장 소중히 여기는 순서입니다. 당신의 인생 오후를 함께합니다."]}
              className="[&>span:first-child]:block [&>span:first-child]:font-bold [&>span:first-child]:text-primary"
            />
          </div>
          <CardRail label="웰케어클리닉 진료 공간" className="[--rail-h:240px] sm:[--rail-h:320px] lg:[--rail-h:440px]">
            {photoList("home.space").map((p, i) => (
              <li key={`${i}-${p.src}`} className={`h-[var(--rail-h)] max-w-[84vw] shrink-0 snap-start ${SPACE_RATIO[i % SPACE_RATIO.length]}`}>
                <div className="relative h-full w-full">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 660px, (min-width: 640px) 480px, 84vw" className="object-cover" />
                </div>
              </li>
            ))}
          </CardRail>
        </div>
      </section>

      {/* 4. 첫 진료 안내 — 가운데 구간 머리 + 다섯 열(위 가는 선 · 번호 · 선 아이콘 · 단계 제목 · 한 줄) */}
      <section aria-labelledby="home-first-visit" className="wrap flex flex-col gap-10 pb-section lg:gap-14">
        <SectionHead align="center" id="home-first-visit" eyebrow="First Visit" title="첫 진료 안내" link={{ href: FIRST_VISIT_HREF, label: "자세히 보기" }} />
        <StepRow steps={STEPS} />
      </section>

      {/* 5. 의료진 — 가운데 구간 머리 + 두 칸(사진 4:5 왼쪽 + 이름 · 직함 · 약력 3줄, doctors.json highlights). 모바일은 사진 위 */}
      <section aria-labelledby="home-doctors" className="wrap flex flex-col gap-10 pb-section lg:gap-14">
        <SectionHead align="center" id="home-doctors" eyebrow="Doctors" title="의료진" link={{ href: "/about/doctors", label: "의료진 소개" }} />
        <ul className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {DOCTORS.map((d) => {
            const p = photo(`home.doctor.${d.slug}`);
            return (
              <li key={d.slug} className="reveal flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                <div className="media-flat relative aspect-[4/5] w-full max-w-[288px] shrink-0 overflow-hidden rounded-card bg-paper sm:w-[45%]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 288px" className="object-cover object-top" />
                </div>
                <div className="flex flex-col gap-4 sm:pt-2">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.4] tracking-[-0.03em] text-primary md:text-[24px]">
                      {d.name} {d.title}
                    </h3>
                    <p className="text-small text-secondary">{d.credential}</p>
                  </div>
                  <ul className="flex flex-col gap-2 border-t border-line pt-4 text-body text-primary">
                    {d.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. 소식 — 가운데 구간 머리 + 줄 목록(clinic.json notices, 관리자에서 고침). 블로그 링크는 아래 칼럼 머리로 옮겼다(12-06) */}
      {NOTICES.length > 0 && (
        <section aria-labelledby="home-news" className="wrap flex flex-col gap-8 pb-section lg:gap-12">
          <SectionHead align="center" id="home-news" eyebrow="News" title="소식" />
          <NoticeList notices={NOTICES} />
        </section>
      )}

      {/* 6-2. 칼럼 — 블로그 정보 글 최신 3개(2026-12-06 대표 지시). 블로그 더 보기 링크는 여기 머리로 옮겼다. 못 읽으면 그리지 않는다 */}
      <HomeColumns />

      {/*
       * 7. 오시는 길 — 가운데 블록: 제목 → 큰 전화번호(가는 굵기) → 주소 → 길찾기 글자 링크. 그 아래 두 칸(약도 | 교통 · 진료시간 목록).
       * 값은 그대로(전화 · 주소 clinic.json, 교통 lib/visit.ts, 진료시간 clinic.json hours).
       */}
      <section aria-labelledby="home-visit" className="wrap flex flex-col gap-10 pb-section lg:gap-14">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="reveal label-en mb-1 text-primary">Location &amp; Contact</p>
          <h2 id="home-visit" className="reveal text-h2 text-primary">
            오시는 길
          </h2>
          <a
            href={`tel:${CLINIC.telephoneE164}`}
            aria-label={`전화 ${CLINIC.telephone}`}
            className="reveal mt-2 rounded-sm font-[family-name:var(--font-display)] text-[40px] font-extralight leading-[1.3] tracking-[0.01em] tabular-nums text-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:text-[56px]"
          >
            {CLINIC.telephone}
          </a>
          <p className="reveal mt-2 text-body-16 text-secondary">{CLINIC.address.full}</p>
          <TextLink className="reveal" link={{ href: DIRECTIONS_URL, label: "네이버지도 길찾기", external: true }} />
        </div>
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:gap-12">
          <a
            href={CLINIC.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="네이버 지도에서 웰케어클리닉 위치 보기"
            className="relative block aspect-[16/10] w-full overflow-hidden rounded-media border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:col-span-7 lg:aspect-auto lg:h-[400px]"
          >
            <VisitMap className="absolute inset-0 h-full w-full" />
          </a>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="flex items-start gap-3 text-body-16 text-primary">
              <span className="pt-0.5 text-accent">
                <SubwayIcon label={SUBWAY.label} />
              </span>
              {SUBWAY.line}
            </p>
            <div className="flex flex-col gap-3">
              <h3 className="text-small font-bold text-primary">진료시간</h3>
              <HoursList />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
