"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_NAME_INTL, HTML_LANG, UI, localeOf, type Locale } from "@/lib/i18n";
import { NAV, isMenuActive, type NavLink } from "@/lib/nav";
import LangMenu from "./LangMenu";
import { ExternalIcon, KakaoIcon } from "./ui";

/**
 * 머리말 — 2026-12-04 11-30 요청서 TABLE 3.
 * - 홈을 포함한 모든 쪽에서 늘 보인다(sticky). 홈 첫 화면이 머리말 뒤로 올라가던 것을 없앴다.
 * - PC(1024px 이상): 주 메뉴 다섯. 마우스를 올리거나 키보드 초점이 가면 그 메뉴 바로 아래에 하위 메뉴만 내려온다(CSS group-hover/focus-within).
 *   예전 화면 가득 펼쳐지던 메가 메뉴·전체 메뉴 버튼은 뺐다.
 * - 모바일: 메뉴 버튼 → 서랍(같은 다섯 묶음).
 * - 2026-12-08: 오른쪽에 언어 메뉴(LangMenu). 외국어 안내 쪽(/en · /zh · /ja)에서는 한국어 메뉴 대신 그 쪽 구간으로 가는 메뉴(IntlHeader).
 */
export default function Header() {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const nav = useRef<HTMLElement>(null);

  // 쪽이 바뀌면 서랍을 닫는다 (렌더 중 파생 상태 갱신 패턴)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDrawer(false);
  }
  // 드롭다운 링크를 눌러 쪽이 바뀌면 초점이 메뉴 안에 남아 하위 메뉴가 열린 채 보인다 — 초점을 푼다
  useEffect(() => {
    const el = document.activeElement;
    if (el instanceof HTMLElement && nav.current?.contains(el)) el.blur();
  }, [pathname]);

  // 관리 쪽(/admin)은 자기 틀(옆 메뉴)만 쓴다 — 2026-12-09
  if (pathname.startsWith("/admin")) return null;

  const locale = localeOf(pathname);
  if (locale) return <IntlHeader locale={locale} />;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base">
      {/* 2026-12-05 G1: 사이트 컨테이너(wrap, 1200)에 맞춰 로고가 본문과 같은 왼쪽 선에 선다 */}
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1520px] items-center justify-between gap-4 px-[var(--container-pad)] lg:px-10">
        <Logo />
        <nav ref={nav} className="hidden h-full items-stretch text-body text-primary lg:flex xl:gap-4" aria-label="주 메뉴">
          {NAV.map((m, i) => {
            const here = isMenuActive(m, pathname);
            return (
              <div key={m.label} className="group relative flex items-center">
                <Link
                  href={m.href}
                  aria-current={here ? "page" : undefined}
                  className={`relative flex h-full items-center whitespace-nowrap px-3 font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.02em] xl:text-[18px] transition-colors xl:px-4 hover:text-accent group-focus-within:text-accent ${
                    here ? "text-accent" : ""
                  }`}
                >
                  {m.label}
                  {here && <span aria-hidden className="absolute inset-x-3 -bottom-px h-[2px] bg-accent xl:inset-x-4" />}
                </Link>
                {/* 하위 메뉴 — 그 메뉴 바로 아래. 위 여백(pt-2)은 마우스가 지나가는 다리라 hover 가 끊기지 않는다 */}
                <div className={`invisible absolute top-full z-10 pt-2 opacity-0 ${i === NAV.length - 1 ? "right-0" : "left-0"} transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}>
                  {/* 마지막 메뉴는 오른쪽 맞춤 — 1024 폭에서 하위 메뉴가 화면 밖으로 5px 나가 가로 스크롤이 생겼다(2026-12-06) */}
                  <ul className="flex w-max min-w-[240px] flex-col whitespace-nowrap rounded-card border border-line bg-white p-2">
                    {m.items.map((it) => (
                      <li key={it.href}>
                        <SubLink link={it} active={pathname === it.href} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <LangMenu current="ko" />
          <a href={`tel:${CLINIC.telephoneE164}`} className="hidden text-small font-semibold tabular-nums text-primary hover:text-accent min-[1360px]:block">
            {CLINIC.telephone}
          </a>
          <a href={CLINIC.kakaoChat} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-kakao hidden font-semibold xl:inline-flex">
            <KakaoIcon size={18} />
            카카오톡 상담
          </a>
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-primary transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
            aria-label="메뉴 열기"
            aria-haspopup="dialog"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 7H21M3 12H21M3 17H21" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
      <Drawer open={drawer} onClose={() => setDrawer(false)} />
    </header>
  );
}

/**
 * 외국어 안내 쪽 머리말 — 로고 | 같은 쪽 구간 메뉴(1024 이상) | 언어 메뉴 · 전화(768 이상).
 * 한 쪽짜리라 모바일 서랍은 없다(구간은 스크롤, 연락은 아래 띠).
 */
function IntlHeader({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  return (
    <header lang={HTML_LANG[locale]} className="sticky top-0 z-40 border-b border-line bg-base">
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1520px] items-center justify-between gap-4 px-[var(--container-pad)] lg:px-10">
        <Logo href={`/${locale}`} label={ui.home} />
        <nav className="hidden h-full items-stretch text-primary lg:flex xl:gap-2" aria-label={CLINIC_NAME_INTL}>
          {ui.nav.map((n) => (
            <a
              key={n.id}
              href={`/${locale}#${n.id}`}
              className="flex h-full items-center whitespace-nowrap px-3 font-[family-name:var(--font-display)] text-[16px] font-semibold transition-colors hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink xl:px-4 xl:text-[17px]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <LangMenu current={locale} label={ui.langMenu} />
          <a href={`tel:${CLINIC.telephoneE164}`} className="hidden text-small font-semibold tabular-nums text-primary hover:text-accent md:block">
            {CLINIC.telephoneE164}
          </a>
        </div>
      </div>
    </header>
  );
}

/** 하위 메뉴 한 줄 — 드롭다운과 서랍이 같이 쓴다 */
function SubLink({ link, active, onNavigate }: { link: NavLink; active?: boolean; onNavigate?: () => void }) {
  const cls = `flex min-h-[44px] items-center gap-2 rounded-sm px-3 py-2 text-body transition-colors hover:bg-tint hover:text-accent focus-visible:bg-tint focus-visible:outline-none ${
    active ? "font-semibold text-accent" : "text-primary"
  }`;
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onNavigate}>
        {link.label}
        <ExternalIcon />
      </a>
    );
  }
  return (
    <Link href={link.href} className={cls} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      {link.label}
    </Link>
  );
}

/** 모바일 서랍 — 다섯 묶음. Esc 나 닫기 버튼, 링크를 누르면 닫힌다 */
function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="메뉴" className="fixed inset-0 z-50 overflow-y-auto bg-base text-primary lg:hidden">
      <div className="wrap flex min-h-full flex-col pb-12">
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <Link href="/" onClick={onClose} className="flex items-center" aria-label="웰케어클리닉 홈">
            <Image src="/logo/wellcare.png" alt={CLINIC.en} width={944} height={160} className="h-[26px] w-auto md:h-[30px]" />
          </Link>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="메뉴 닫기"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-sm hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <nav aria-label="메뉴" className="flex flex-col border-t border-line-strong">
          {NAV.map((m) => (
            <div key={m.label} className="flex flex-col gap-1 border-b border-line py-5">
              <Link href={m.href} onClick={onClose} className="text-lead text-primary hover:text-accent">
                {m.label}
              </Link>
              <ul className="-mx-3 flex flex-col">
                {m.items.map((it) => (
                  <li key={it.href}>
                    <SubLink link={it} active={pathname === it.href} onNavigate={onClose} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-4">
          <p className="flex flex-col gap-1 text-small text-secondary">
            <span>{CLINIC.address.full}</span>
            <a href={`tel:${CLINIC.telephoneE164}`} className="self-start font-semibold text-primary">
              {CLINIC.telephone}
            </a>
          </p>
          <a href={CLINIC.kakaoChat} target="_blank" rel="noopener noreferrer" className="btn btn-kakao btn-lg self-start font-semibold">
            <KakaoIcon size={22} />
            카카오톡 상담
          </a>
        </div>
      </div>
    </div>
  );
}

/** 흰 바탕용 로고 — 병원 실제 로고(public/logo/wellcare.png, 944×160) */
export function Logo({ className = "", href = "/", label = "웰케어클리닉 홈" }: { className?: string; href?: string; label?: string }) {
  return (
    <Link href={href} className={`flex shrink-0 items-center ${className}`} aria-label={label}>
      <Image src="/logo/wellcare.png" alt={CLINIC.en} width={944} height={160} priority className="h-[26px] w-auto md:h-[30px]" />
    </Link>
  );
}
