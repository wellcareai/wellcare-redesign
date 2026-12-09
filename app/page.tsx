import Image from "next/image";
import Link from "next/link";
import ReserveBand from "@/components/ReserveBand";
import { LineBlock, tieDots } from "@/components/blocks";
import { BusIcon, ExternalIcon, SubwayIcon, TextLink } from "@/components/ui";
import { ADULT, CUSTOM, KIDS } from "@/lib/checkups";
import { CLINIC, HOURS, NOTICES } from "@/lib/clinic";
import { FIRST_VISIT_HREF, LIFE_URL } from "@/lib/nav";
import { DIRECTOR_QUOTE } from "@/lib/philosophy";
import { photo, photoOrNone } from "@/lib/photos";
import { FUNCTIONAL, SPECIAL } from "@/lib/programs";
import { TV, VIDEOS, thumb, watchUrl } from "@/lib/videos";
import { BLOG_URL, BUS, DIRECTIONS_URL, SUBWAY } from "@/lib/visit";

/*
 * 홈 — 2026-12-09 사용자가 준 시안 사이트(홈) 모양으로 다시 짰다. 아래 순서:
 * 1 첫 화면(사진 위 제목 · 한 줄 · 흰 버튼) → 2 소개 띠(옅은 면: 제목 · 소개 문단 · 대표원장 인용 카드)
 * → 3 탭 타일(진료 분야 · 검진 프로그램 · 치료 프로그램 · 웰케어 라이프) → 4 웰케어TV 영상 셋 → 5 웰케어 소식 카드
 * → 6 오시는 길 | 진료시간(줄 목록 두 칸) → 7 예약 안내 띠.
 * 12-06 헬로웰 구성(사진만 큰 첫 화면 · 반반 타일 · 첫 진료 단계 · 의료진 · 칼럼 · 약도)은 홈에서 뺐다 — 부품(HeroSlides · ShortcutTiles · StepRow · Columns)은 남아 있다.
 * 탭은 라디오 + group-has 라 자바스크립트 없이 바뀌고, 네 묶음 모두 서버 HTML 에 있다.
 * 문구: 첫 화면 제목 · 소개 문단은 12-09 병원 회의의 명사형 초안을 유지, 소개 제목 · 탭 타일 한 줄 · 웰케어 라이프 네 칸은 시안 문구(병원 확인 대기).
 * 사진: 시안의 타일 그림은 출처를 확인하지 못해 가져오지 않았다 — photos.json `home.tile.*`(관리자 사진 바꾸기)의 병원 실사 · 기존 스톡. 비면 진한 면.
 */

type Tile = { title: string; desc: string; href: string; external?: boolean; photo?: { src: string; alt: string } };

/** 치료 프로그램 타일 한 줄 — 시안 문구(짧은 설명). programs.json summary 는 길어서 타일에 안 맞는다 */
const SPECIAL_LINE: Record<string, string> = {
  hbot: "고압 환경에서 순수 산소 호흡",
  tms: "자기장으로 뇌 부위 자극",
  pbm: "근적외선 광자극",
  fmt: "경구 캡슐 장내미생물 이식",
};

const TABS: { id: string; label: string; cols: string; on: string; show: string; tiles: Tile[]; more?: { href: string; label: string } }[] = [
  {
    id: "ht-care",
    label: "진료 분야",
    cols: "lg:grid-cols-3",
    on: "group-has-[#ht-care:checked]/tabs:border-ink group-has-[#ht-care:checked]/tabs:text-primary",
    show: "group-has-[#ht-care:checked]/tabs:flex",
    tiles: FUNCTIONAL.map((p) => ({ title: p.name, desc: p.summary, href: p.href, photo: photoOrNone(`home.tile.care.${p.slug}`) })),
  },
  {
    id: "ht-checkup",
    label: "검진 프로그램",
    cols: "lg:grid-cols-4",
    on: "group-has-[#ht-checkup:checked]/tabs:border-ink group-has-[#ht-checkup:checked]/tabs:text-primary",
    show: "group-has-[#ht-checkup:checked]/tabs:flex",
    tiles: [
      { title: ADULT.title, desc: `${ADULT.basic.title} · 자율신경계 · 당독소 · 혈액 · 소변유기산`, href: "/checkup/adult", photo: photoOrNone("home.tile.checkup.adult") },
      { title: ADULT.plus.title, desc: "심혈관 · 장 · 뇌 · 대사 · 해독 · 여성 · 정신 건강", href: "/checkup/adult#plus", photo: photoOrNone("home.tile.checkup.plus") },
      { title: KIDS.title, desc: "키즈 · 키즈 플러스 · 그로스", href: "/checkup/kids", photo: photoOrNone("home.tile.checkup.kids") },
      { title: CUSTOM.title, desc: "상담 뒤 필요한 검사만 골라 구성", href: "/checkup/custom", photo: photoOrNone("home.tile.checkup.custom") },
    ],
  },
  {
    id: "ht-special",
    label: "치료 프로그램",
    cols: "lg:grid-cols-4",
    on: "group-has-[#ht-special:checked]/tabs:border-ink group-has-[#ht-special:checked]/tabs:text-primary",
    show: "group-has-[#ht-special:checked]/tabs:flex",
    tiles: SPECIAL.map((p) => ({ title: p.name, desc: SPECIAL_LINE[p.slug] ?? "", href: p.href, photo: photoOrNone(`special.${p.slug}`) })),
  },
  {
    id: "ht-life",
    label: "웰케어 라이프",
    cols: "lg:grid-cols-4",
    on: "group-has-[#ht-life:checked]/tabs:border-ink group-has-[#ht-life:checked]/tabs:text-primary",
    show: "group-has-[#ht-life:checked]/tabs:flex",
    tiles: [
      { title: "식탁", desc: "쿠킹 · 이유식 클래스", href: LIFE_URL, external: true, photo: photoOrNone("home.tile.life.table") },
      { title: "움직임", desc: "림프순환 · 요가 · 타이치", href: LIFE_URL, external: true, photo: photoOrNone("home.tile.life.move") },
      { title: "마음", desc: "그룹코칭 · 아로마 · 심리상담", href: LIFE_URL, external: true, photo: photoOrNone("home.tile.life.mind") },
      { title: "배움", desc: "저자 · 전문가 강연", href: LIFE_URL, external: true, photo: photoOrNone("home.tile.life.learn") },
    ],
    more: { href: LIFE_URL, label: "웰케어 라이프 홈페이지 바로가기" },
  },
];

/** 4. 웰케어TV — 감수 후보(held)가 아닌 최신 셋. 제목은 유튜브에 올린 그대로 */
const TV_PICKS = VIDEOS.filter((v) => !v.held).slice(0, 3);

const H2 = "text-[24px] font-bold leading-[1.35] tracking-[-0.03em] text-primary md:text-[28px]";
const ROW = "flex gap-4 border-b border-line py-4 text-body-16 text-primary";

export default function Home() {
  const hero = photo("home.hero");
  return (
    <>
      {/* 1. 첫 화면 — 병원 실사 한 장 위에 제목 · 한 줄 · 흰 버튼(왼쪽 아래). 글 뒤는 아래로 짙어지는 막(photo-veil) */}
      <section aria-labelledby="home-title" className="relative flex min-h-[min(78svh,720px)] items-end bg-ink text-white">
        <div className="media-flat absolute inset-0">
          <Image src={hero.src} alt={hero.alt} fill priority quality={90} sizes="100vw" className="object-cover" />
        </div>
        <span aria-hidden className="photo-veil absolute inset-0" />
        <div className="wrap relative w-full pb-14 pt-40 md:pb-20">
          <h1 id="home-title" className="text-[34px] font-bold leading-[1.3] tracking-[-0.03em] md:text-[48px] lg:text-[58px]">
            아프기 전에,
            <br />내 몸을 먼저 살피는 곳
          </h1>
          <LineBlock
            lines={["가정의학과 전문의 · 노화과학 박사가", "한 사람에게 맞춰 설계하는 예방의학 · 기능의학 클리닉"]}
            className="mt-4 text-[18px] leading-[1.65] text-white md:text-[19px]"
          />
          <Link href={FIRST_VISIT_HREF} className="btn btn-lg btn-white mt-8 rounded-pill font-semibold">
            첫 진료 안내
          </Link>
        </div>
      </section>

      {/* 2. 소개 띠 — 옅은 면 가운데: 제목 → 소개 문단(12-09 명사형 초안) → 강조 두 줄 → 대표원장 인용 카드(흰 판) */}
      <section aria-labelledby="home-intro" className="bg-sand">
        <div className="wrap flex flex-col items-center py-20 text-center md:py-24">
          <h2 id="home-intro" className="text-[26px] font-bold leading-[1.35] tracking-[-0.03em] text-primary md:text-[38px]">
            질병보다 먼저,
            <br />
            건강의 근본을 봅니다
          </h2>
          <LineBlock
            lines={[
              "웰케어클리닉은 선정릉역의 예방의학 · 기능의학 클리닉.",
              "아직 질병은 아니지만 피로 · 수면 · 소화 · 체중으로 불편한 분들을 위한 곳.",
              "기능의학 검사로 몸 상태를 확인하고, 한 사람에게 맞춘 영양 진료와 항노화 진료를 설계.",
            ]}
            className="mt-8 max-w-text text-[18px] leading-[1.75] text-secondary"
          />
          <LineBlock
            lines={["치료보다 조기 발견, 조기 발견보다 예방.", "웰케어클리닉이 진료에서 가장 소중히 여기는 순서."]}
            className="mt-6 text-[18px] font-bold leading-[1.75] text-accent"
          />
          <figure className="mt-10 w-full max-w-[720px] rounded-card bg-white px-6 py-7 text-left md:px-8">
            <blockquote className="text-body-16 leading-[1.8] text-primary">“{DIRECTOR_QUOTE.lines.join(" ")}”</blockquote>
            <figcaption className="mt-4 text-body text-secondary">— {DIRECTOR_QUOTE.by}</figcaption>
          </figure>
        </div>
      </section>

      {/* 3. 탭 타일 — 라디오 넷이 탭(글자 아래 굵은 선), 고른 묶음만 보인다. 타일 = 사진 + 아래 막 + 이름 · 한 줄, 통째로 링크 */}
      <section aria-labelledby="home-programs" className="group/tabs wrap pt-20 md:pt-24">
        <h2 id="home-programs" className="sr-only">
          진료 · 검진 · 치료 프로그램
        </h2>
        <div role="radiogroup" aria-labelledby="home-programs" className="-mx-[var(--container-pad)] flex gap-x-6 overflow-x-auto border-b-2 border-ink px-[var(--container-pad)] md:mx-0 md:gap-x-9 md:px-0">
          {TABS.map((t, i) => (
            <label
              key={t.id}
              htmlFor={t.id}
              className={`-mb-[2px] flex min-h-[52px] shrink-0 cursor-pointer items-center whitespace-nowrap border-b-[3px] border-transparent text-[19px] font-bold tracking-[-0.03em] text-tertiary hover:text-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink md:text-[22px] ${t.on}`}
            >
              <input type="radio" name="home-tab" id={t.id} defaultChecked={i === 0} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
        {TABS.map((t) => (
          <div key={t.id} className={`hidden flex-col pt-6 ${t.show}`}>
            <ul className={`grid gap-4 sm:grid-cols-2 ${t.cols}`}>
              {t.tiles.map((x) => (
                <li key={x.title}>
                  <a
                    href={x.href}
                    {...(x.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="media-flat group/tile relative flex aspect-[16/10] items-end overflow-hidden rounded-card bg-panel text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:aspect-[4/3] lg:aspect-square"
                  >
                    {x.photo && <Image src={x.photo.src} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
                    {x.photo && <span aria-hidden className="photo-veil absolute inset-0" />}
                    <span className="relative flex w-full flex-col gap-1 p-5 md:p-6">
                      <span className="flex items-center gap-2 text-[20px] font-bold leading-[1.4] tracking-[-0.03em] md:text-[21px]">
                        {tieDots(x.title)}
                        {x.external && <ExternalIcon />}
                      </span>
                      {x.desc && <span className="text-body leading-[1.6] text-white">{tieDots(x.desc)}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {t.more && <TextLink className="mt-4 self-start" link={{ href: t.more.href, label: t.more.label, external: true }} />}
          </div>
        ))}
      </section>

      {/* 4. 웰케어TV — 제목 · 채널 이름 · 오른쪽 채널 링크, 아래 영상 셋(썸네일 + 재생 표시 + 제목). 유튜브 새 창 */}
      <section aria-labelledby="home-tv" className="wrap pt-20 md:pt-24">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <h2 id="home-tv" className={H2}>
            웰케어TV
          </h2>
          <p className="text-body-16 text-secondary">{TV.channelName}</p>
          <TextLink className="md:ml-auto" link={{ href: TV.channelUrl, label: "유튜브 채널 바로가기", external: true }} />
        </div>
        <ul className="mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {TV_PICKS.map((v) => (
            <li key={v.id}>
              <a href={watchUrl(v.id)} target="_blank" rel="noopener noreferrer" className="group/vid flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                <span className="relative block aspect-video overflow-hidden bg-ink">
                  <Image src={thumb(v.id)} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span aria-hidden className="absolute left-1/2 top-1/2 flex h-[42px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[12px] bg-[#f00]">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="#fff">
                      <path d="M5 2.5v13l11-6.5z" />
                    </svg>
                  </span>
                </span>
                <span className="text-body-16 font-medium text-primary group-hover/vid:text-accent">
                  {v.title}
                  <span className="sr-only"> (유튜브, 새 창)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. 웰케어 소식 — 둥근 선 카드 하나: 작은 머리 → 소식 제목(clinic.json notices, 관리자에서 고침) → 한 줄 → 블로그 링크 */}
      {NOTICES.length > 0 && (
        <section aria-labelledby="home-news" className="wrap pt-20 md:pt-24">
          <div className="flex flex-col items-start gap-2 rounded-card border border-line px-6 py-8 md:px-10 md:py-10">
            <h2 id="home-news" className="text-body font-bold text-accent">
              웰케어 소식
            </h2>
            <ul className="flex flex-col gap-1">
              {NOTICES.map((n) => (
                <li key={n.title} className="text-[21px] font-bold leading-[1.45] tracking-[-0.03em] text-primary md:text-[24px]">
                  {n.link ? (
                    <a href={n.link} className="hover:text-accent">
                      {n.title}
                    </a>
                  ) : (
                    n.title
                  )}
                </li>
              ))}
            </ul>
            <p className="text-body-16 text-secondary">이벤트 · 공지 · 건강 칼럼은 네이버 블로그에서 전해 드립니다.</p>
            <TextLink className="mt-1" link={{ href: BLOG_URL, label: "네이버 블로그 바로가기", external: true }} />
          </div>
        </section>
      )}

      {/* 6. 오시는 길 | 진료시간 — 두 칸, 위 굵은 선 아래 줄 목록. 값은 clinic.json · lib/visit.ts */}
      <section aria-label="오시는 길과 진료시간" className="wrap grid gap-x-14 gap-y-14 py-20 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className={H2}>오시는 길</h2>
          <ul className="mt-6 border-t-2 border-ink">
            <li className={ROW}>
              <b className="w-[72px] shrink-0 font-bold md:w-[96px]">주소</b>
              <span className="flex flex-wrap items-center gap-x-3">
                {CLINIC.address.region} {CLINIC.address.locality} {CLINIC.address.street}
                <TextLink link={{ href: DIRECTIONS_URL, label: "길찾기", external: true }} />
              </span>
            </li>
            <li className={ROW}>
              <span className="w-[72px] shrink-0 text-accent md:w-[96px]">
                <SubwayIcon label={SUBWAY.label} />
              </span>
              <span>{SUBWAY.line}</span>
            </li>
            <li className={ROW}>
              <span className="w-[72px] shrink-0 text-accent md:w-[96px]">
                <BusIcon label={BUS.label} />
              </span>
              <span className="flex flex-col">
                {BUS.stop}
                <span className="text-body text-secondary">{BUS.routes.map((r) => r.nums.replace(/, /g, " · ")).join(" · ")}</span>
              </span>
            </li>
            <li className={ROW}>
              <b className="w-[72px] shrink-0 font-bold md:w-[96px]">전화</b>
              <a href={`tel:${CLINIC.telephoneE164}`} className="text-[19px] font-bold tabular-nums text-accent hover:underline">
                {CLINIC.telephone}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={H2}>진료시간</h2>
          <dl className="mt-6 border-t-2 border-ink">
            {HOURS.map((h) => (
              <div key={h.label} className={`${ROW} items-baseline justify-between`}>
                <dt className="font-bold">{h.label}</dt>
                <dd className="text-right text-[19px] font-bold tabular-nums">{h.value}</dd>
              </div>
            ))}
          </dl>
          <TextLink className="mt-4" link={{ href: "/about/visit", label: "원장님별 진료 일정 보기" }} />
        </div>
      </section>

      {/* 7. 예약 안내 띠 */}
      <ReserveBand />
    </>
  );
}
