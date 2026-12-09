"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CLINIC, SOCIAL } from "@/lib/clinic";
import { CLINIC_NAME_INTL, HTML_LANG, UI, localeOf, type Locale } from "@/lib/i18n";
import { FOOTER_LINKS } from "@/lib/nav";

/** 사업자 정보 한 줄 — 값은 clinic.json 그대로 */
const LEGAL: [string, string][] = [
  ["상호", CLINIC.legalName],
  ["대표원장", CLINIC.director],
  ["사업자등록번호", CLINIC.businessNumber],
  ["팩스", CLINIC.fax],
  ["이메일", CLINIC.email],
];

function SocialIcon({ k }: { k: (typeof SOCIAL)[number]["key"] }) {
  // 피그마 소셜/유튜브 · 블로그 — 1px 사각 테두리 28. 인스타그램은 병원 계정이 없어 뺐다 (2026-11-28)
  if (k === "youtube") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path
          d="M6.6 0.6H21.4C24.7137 0.6 27.4 3.28629 27.4 6.6V21.4C27.4 24.7137 24.7137 27.4 21.4 27.4H6.6C3.28629 27.4 0.6 24.7137 0.6 21.4V6.6C0.6 3.28629 3.28629 0.6 6.6 0.6Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M11.5 10.5L17.5 14L11.5 17.5V10.5Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M6.6 0.6H21.4C24.7137 0.6 27.4 3.28629 27.4 6.6V21.4C27.4 24.7137 24.7137 27.4 21.4 27.4H6.6C3.28629 27.4 0.6 24.7137 0.6 21.4V6.6C0.6 3.28629 3.28629 0.6 6.6 0.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M9.5 19V9H11.2L16.8 16.2V9H18.5V19H16.8L11.2 11.8V19H9.5Z" fill="currentColor" />
    </svg>
  );
}

/*
 * 바닥글 — 2026-12-06 레퍼런스(헬로웰) 적용: 어두운 바탕(잉크 #1D2226) + 흰 글. 병원 이름은 글자로(로고 그림은 어두운 바탕에서 회색 글자가 묻혀 쓰지 않는다 — 로고는 고치지 않음).
 * 위: 로고 · 주소 · 전화(크게) | 메뉴 두 줄. 아래 가는 선 밑: 사업자 정보 한 줄 묶음 · 저작권 · 약관 · 소셜.
 * 2026-12-06 대표 "추천대로": 진료시간 표는 홈 오시는 길과 겹쳐 바닥글에서 불다. 메뉴의 '진료시간 및 오시는 길' 링크로 간다.
 * 찾는 순서(어디 · 전화 · 언제)가 먼저, 사업자 정보는 작게. 값은 전부 clinic.json 그대로.
 */
export default function Footer() {
  // 2026-12-08: 외국어 안내 쪽에서는 그 언어 바닥글 — 주소로 언어를 알아야 해서 클라이언트 부품이 됐다(서버에서도 그대로 그려진다)
  const pathname = usePathname();
  const locale = localeOf(pathname);
  // 관리 쪽(/admin)은 자기 틀만 쓴다 — 2026-12-09
  if (pathname.startsWith("/admin")) return null;
  if (locale) return <IntlFooter locale={locale} />;
  return (
    // 2026-12-07 헬로웰 톤: 레퍼런스 바닥글처럼 왼쪽 병원 이름 | 오른쪽에 주소 · 사업자 정보 · 메뉴 · 전화 · 저작권을 세로로 쌓는다
    <footer className="bg-night text-white">
      <div className="wrap grid gap-10 pb-12 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-4">
          <Link href="/" className="rounded-sm font-[family-name:var(--font-display)] text-[22px] font-semibold leading-[1.4] tracking-[-0.02em] text-white underline-offset-4 hover:underline">
            {CLINIC.name}
          </Link>
          <p className="label-en mt-2 text-white/65">WellCare Clinic</p>
        </div>

        <div className="flex flex-col gap-7 text-small lg:col-span-7 lg:col-start-6">
          <address className="flex flex-col gap-1 not-italic text-white/85">
            <span>{CLINIC.address.full}</span>
            <a href={`tel:${CLINIC.telephoneE164}`} aria-label={`전화 ${CLINIC.telephone}`} className="mt-3 flex items-baseline gap-3 self-start text-white underline-offset-4 hover:underline">
              <span className="label-en text-white/70">Tel</span>
              <span className="font-[family-name:var(--font-display)] text-[22px] font-light tabular-nums">{CLINIC.telephone}</span>
            </a>
          </address>

          <dl className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL.map(([k, v]) => (
              <div key={k} className="flex gap-1.5">
                <dt className="font-semibold text-white/70">{k}</dt>
                <dd className="text-white/85">{v}</dd>
              </div>
            ))}
          </dl>

          <nav aria-label="바닥글 메뉴">
            <ul className="flex flex-wrap gap-x-5">
              {FOOTER_LINKS.flat().map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex min-h-9 items-center text-white/70 underline-offset-4 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/terms" className="flex min-h-9 items-center text-white/70 underline-offset-4 hover:text-white hover:underline">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="flex min-h-9 items-center font-semibold text-white underline-offset-4 hover:underline">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-end gap-4">
            <div className="flex gap-2 text-white">
              {SOCIAL.map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-white/75">
                  <SocialIcon k={s.key} />
                </a>
              ))}
            </div>
          </div>

          <p className="border-t border-white/15 pt-5 text-white/60">Copyright ⓒ WellCare Clinic</p>
        </div>
      </div>
    </footer>
  );
}

/** 외국어 안내 쪽 바닥글 — 같은 틀에 그 언어 이름표. 사업자 정보 값(상호 · 대표원장)은 등록된 한글 그대로 */
function IntlFooter({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const f = ui.footer;
  const legal: [string, string, boolean][] = [
    [f.legal.name, CLINIC.legalName, true],
    [f.legal.director, CLINIC.director, true],
    [f.legal.biz, CLINIC.businessNumber, false],
    [f.legal.fax, CLINIC.fax, false],
    [f.legal.email, CLINIC.email, false],
  ];
  const links = [
    { href: "/", label: f.korean },
    { href: "/terms", label: f.terms },
    { href: "/privacy", label: f.privacy },
  ];
  return (
    <footer lang={HTML_LANG[locale]} className="bg-night text-white">
      <div className="wrap grid gap-10 pb-12 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-4">
          <Link href={`/${locale}`} className="rounded-sm font-[family-name:var(--font-display)] text-[22px] font-semibold leading-[1.4] text-white underline-offset-4 hover:underline">
            {CLINIC_NAME_INTL}
          </Link>
          <p className="mt-2 text-white/65" lang="ko">
            {CLINIC.name}
          </p>
        </div>

        <div className="flex flex-col gap-7 text-small lg:col-span-7 lg:col-start-6">
          <address className="flex flex-col gap-1 not-italic text-white/85">
            <span>{ui.address}</span>
            <span className="text-white/65" lang="ko">
              {CLINIC.address.full}
            </span>
            <a href={`tel:${CLINIC.telephoneE164}`} className="mt-3 flex items-baseline gap-3 self-start text-white underline-offset-4 hover:underline">
              <span className="label-en text-white/70">Tel</span>
              <span className="font-[family-name:var(--font-display)] text-[22px] font-light tabular-nums">{CLINIC.telephoneE164}</span>
            </a>
          </address>

          <dl className="flex flex-wrap gap-x-5 gap-y-1">
            {legal.map(([k, v, ko]) => (
              <div key={k} className="flex gap-1.5">
                <dt className="font-semibold text-white/70">{k}</dt>
                <dd className="text-white/85" lang={ko ? "ko" : undefined}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <nav aria-label={f.menu}>
            <ul className="flex flex-wrap gap-x-5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} hrefLang="ko" className="flex min-h-9 items-center text-white/70 underline-offset-4 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="border-t border-white/15 pt-5 text-white/60">Copyright ⓒ WellCare Clinic</p>
        </div>
      </div>
    </footer>
  );
}
