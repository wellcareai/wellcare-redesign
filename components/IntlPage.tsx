import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CLINIC, HOURS, SITE_URL } from "@/lib/clinic";
import { HTML_LANG, UI, type Locale } from "@/lib/i18n";
import { INTL } from "@/lib/intl-content";
import { photo } from "@/lib/photos";
import { FUNCTIONAL, SPECIAL, type Program } from "@/lib/programs";
import { BUS, DIRECTIONS_URL } from "@/lib/visit";
import { ProcessSteps } from "./blocks";
import { Chevron, ExternalIcon, KakaoIcon, PhoneIcon } from "./ui";

/*
 * 외국어 안내 한 쪽(/en · /zh · /ja) — 2026-12-08. 한국어 홈과 같은 언어(흰 바탕 · 가운데 소개 블록 · 선으로 나눈 줄 목록 · 과정 칸)로
 * 첫 화면 → 소개 → 진료 분야 → 검진 · 특수 프로그램 → 첫 진료 → 진료시간 · 오시는 길. 상세는 한국어 쪽으로 연결(hrefLang="ko" + 표시).
 * 번역 원고는 lib/intl-content.ts, 전화 · 시간 · 버스 번호 같은 값은 한국어 쪽과 같은 데이터에서 읽는다.
 * html lang 은 ko 라서 이 쪽 글 전체를 lang 요소로 감싼다(글꼴 · 줄바꿈 규칙도 그 lang 에 걸린다 — globals.css base).
 */

export function intlMetadata(locale: Locale): Metadata {
  const t = INTL[locale];
  return {
    title: { absolute: t.meta.title },
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ko: "/", en: "/en", "zh-Hans": "/zh", ja: "/ja" },
    },
    openGraph: { type: "website", siteName: "WellCare Clinic", title: t.meta.title, description: t.meta.description, url: `${SITE_URL}/${locale}` },
  };
}

const H2 = "text-h2 text-primary";
const SECTION = "scroll-mt-[var(--header-h)] border-t border-line";

/** 한국어 상세 쪽으로 가는 줄 — 이름(크게) · 한 줄 · 오른쪽 꺾쇠 */
function KoRow({ href, name, summary, tag }: { href: string; name: string; summary?: string; tag: string }) {
  return (
    <li className="border-b border-line">
      <Link href={href} hrefLang="ko" className="tlink-host group flex items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:py-7">
        <span className="flex flex-col gap-2">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-h3 text-primary group-hover:text-accent">{name}</span>
            <span className="rounded-sm bg-tint px-2 py-0.5 text-[16px] font-medium leading-[1.4] text-accent">{tag}</span>
          </span>
          {summary && <span className="text-body text-secondary">{summary}</span>}
        </span>
        <Chevron size={18} className="tlink-arrow shrink-0 text-accent" />
      </Link>
    </li>
  );
}

function ProgramRows({ list, items, tag }: { list: Program[]; items: Record<string, { name: string; summary: string }>; tag: string }) {
  return (
    <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-16">
      {list
        .filter((p) => items[p.slug])
        .map((p) => (
          <KoRow key={p.slug} href={p.href} name={items[p.slug].name} summary={items[p.slug].summary} tag={tag} />
        ))}
    </ul>
  );
}

export default function IntlPage({ locale }: { locale: Locale }) {
  const t = INTL[locale];
  const hero = photo("home.hero");
  const tel = CLINIC.telephoneE164;
  const L = t.location;

  return (
    <div lang={HTML_LANG[locale]}>
      {/* 1. 첫 화면 — 사진만 크게(사진 위 글 없음), 아래 가운데 소개 블록 */}
      <div className="media-flat relative h-[52svh] min-h-[320px] w-full overflow-hidden lg:h-[calc(100svh-var(--header-h)-220px)] lg:min-h-[420px] lg:max-h-[720px]">
        <Image src={hero.src} alt={t.heroAlt} fill priority quality={90} sizes="100vw" className="object-cover" />
      </div>
      <section className="wrap flex flex-col items-center gap-6 py-16 text-center lg:py-24">
        <p className="text-small font-bold text-accent">{t.eyebrow}</p>
        <h1 className="text-h1 max-w-[20em] text-primary">{t.title}</h1>
        <p className="text-body-16 max-w-text text-secondary">{t.intro}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href={`tel:${tel}`} className="btn btn-lg font-semibold">
            <PhoneIcon size={20} />
            <span>
              {t.callCta} <span className="tabular-nums">{tel}</span>
            </span>
          </a>
          <a href={CLINIC.kakaoChat} target="_blank" rel="noopener noreferrer" className="btn btn-kakao btn-lg font-semibold">
            <KakaoIcon size={22} />
            {t.kakaoCta}
          </a>
        </div>
        <p className="text-small text-tertiary">{t.koreanOnly}</p>
      </section>

      {/* 2. 소개 — 진료 철학 제목 + 세 줄 */}
      <section id="about" aria-labelledby="about-h" className={SECTION}>
        <div className="wrap grid gap-10 py-section lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="text-small font-bold text-accent">{t.about.heading}</p>
            <h2 id="about-h" className={H2}>
              {t.about.title}
            </h2>
          </div>
          <ol className="flex flex-col border-b border-line lg:col-span-6 lg:col-start-7">
            {t.about.points.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[40px_minmax(0,1fr)] gap-4 border-t border-line py-6 md:py-7">
                <span className="pt-1 font-[family-name:var(--font-en)] text-[16px] font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex flex-col gap-2">
                  <span className="text-h3 text-primary">{p.title}</span>
                  <span className="text-body text-secondary">{p.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. 진료 분야 */}
      <section id="care" aria-labelledby="care-h" className={SECTION}>
        <div className="wrap flex flex-col gap-10 py-section">
          <div className="flex flex-col gap-3">
            <h2 id="care-h" className={H2}>
              {t.care.heading}
            </h2>
            <p className="text-body-16 text-secondary">{t.care.lead}</p>
          </div>
          <ProgramRows list={FUNCTIONAL} items={t.care.items} tag={t.koreanTag} />
        </div>
      </section>

      {/* 4. 검진 · 특수 프로그램 */}
      <section id="programs" aria-labelledby="checkup-h" className={SECTION}>
        <div className="wrap flex flex-col gap-10 py-section">
          <h2 id="checkup-h" className={H2}>
            {t.checkup.heading}
          </h2>
          <ul className="grid border-t border-line md:grid-cols-3 md:gap-x-10">
            {t.checkup.items.map((c) => (
              <KoRow key={c.href} href={c.href} name={c.name} tag={t.koreanTag} />
            ))}
          </ul>
          <h2 id="special-h" className={`${H2} mt-10 lg:mt-16`}>
            {t.special.heading}
          </h2>
          <ProgramRows list={SPECIAL} items={t.special.items} tag={t.koreanTag} />
        </div>
      </section>

      {/* 5. 첫 진료 다섯 단계 */}
      <section id="first-visit" aria-labelledby="first-h" className={SECTION}>
        <div className="wrap flex flex-col gap-10 py-section">
          <h2 id="first-h" className={H2}>
            {t.firstVisit.heading}
          </h2>
          <ProcessSteps steps={t.firstVisit.steps.map((s) => ({ title: s.title, notes: s.bring ? [s.desc, `${t.firstVisit.bring}: ${s.bring}`] : [s.desc] }))} />
        </div>
      </section>

      {/* 6. 진료시간 · 오시는 길 */}
      <section id="location" aria-labelledby="loc-h" className={SECTION}>
        <div className="wrap flex flex-col gap-10 py-section">
          <h2 id="loc-h" className={H2}>
            {L.heading}
          </h2>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <dl className="flex flex-col border-b border-line">
              <Info label={L.address}>
                <span>{UI[locale].address}</span>
                <span className="text-secondary" lang="ko">
                  {CLINIC.address.full}
                </span>
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="tlink mt-1 inline-flex min-h-[44px] items-center gap-1.5 self-start font-bold text-accent">
                  <span className="tlink-label">{L.directions}</span>
                  <ExternalIcon />
                </a>
              </Info>
              <Info label={L.subway}>
                <span>{L.subwayLine}</span>
              </Info>
              <Info label={L.bus}>
                <span>{L.busStop}</span>
                <span className="text-secondary">
                  {BUS.routes.map((r) => `${L.busKinds[r.kind] ?? r.kind} ${r.nums}`).join(" · ")}
                </span>
              </Info>
            </dl>
            <dl className="flex flex-col border-b border-line">
              <Info label={L.hours}>
                <span className="flex flex-col gap-1.5">
                  {HOURS.map((h) => (
                    <span key={h.label} className="flex flex-wrap justify-between gap-x-6">
                      <span className="text-secondary">{L.hourLabels[h.label] ?? h.label}</span>
                      <span className="font-semibold tabular-nums text-primary">{L.hourValues[h.value] ?? h.value}</span>
                    </span>
                  ))}
                </span>
              </Info>
              <Info label={L.phone}>
                <a href={`tel:${tel}`} className="self-start font-[family-name:var(--font-display)] text-[28px] font-light leading-[1.3] tabular-nums text-primary underline-offset-4 hover:underline md:text-[36px]">
                  {tel}
                </a>
              </Info>
              <Info label={L.email}>
                <a href={`mailto:${CLINIC.email}`} className="self-start text-primary underline-offset-4 hover:underline">
                  {CLINIC.email}
                </a>
              </Info>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-line py-6 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6">
      <dt className="text-body font-semibold text-accent">{label}</dt>
      <dd className="flex flex-col gap-1.5 text-body text-primary">{children}</dd>
    </div>
  );
}
