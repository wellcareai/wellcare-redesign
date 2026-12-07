"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLINIC } from "@/lib/clinic";

/**
 * 화면에 떠 있는 버튼 (2026-11-16 수정 요청, 2026-11-28 정리).
 * - 오른쪽: 카카오톡(카카오 노란색) · 전화 · 오시는 길 (원형)
 * - 2026-11-28: 예약은 카카오톡 채널 하나로 통일해 '예약' 원과 왼쪽 아래 '상담 · 예약' 알약을 뺐다 (같은 곳으로 가는 버튼이 겹쳤다)
 * 2026-11-28: 모바일에서는 44px 원에 그림만(글자는 화면 낭독기용) — 카드 글자를 가리지 않게.
 * 관리 쪽(/admin)에서는 숨긴다.
 * 2026-11-29: 떠 있는 원이 내용을 가렸다(모바일 카드 글자·첫 화면 버튼, PC 맨 아래 링크).
 *  - 모바일: 화면 아래 고정 띠 한 줄(세 칸). 본문은 띠 높이만큼 아래 여백을 두어 가리지 않는다(globals.css `quick-bar`).
 *    2026-12-06 대표 "하단 버튼 3개 좀 나눠지게": 세 칸을 따로 떨어진 버튼(높이 48, 모서리 12, 사이 8)으로. 카카오 노랑 · 나머지 흰 바탕 + 회색 테두리. 띠 높이 8 + 48 + 8 = 64.
 *  - PC: 오른쪽 원 세 개는 그대로, 바닥글(footer)이 화면에 들어오면 숨는다.
 */

const ICON = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

const ITEMS = [
  {
    label: "카카오톡",
    href: CLINIC.kakaoChat,
    external: true,
    solid: true,
    icon: (
      <svg {...ICON}>
        <path d="M12 4.5c-4.7 0-8.5 2.9-8.5 6.6 0 2.3 1.5 4.3 3.8 5.5l-.8 3.1 3.5-2.2c.6.1 1.3.2 2 .2 4.7 0 8.5-2.9 8.5-6.6S16.7 4.5 12 4.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "전화",
    href: `tel:${CLINIC.telephoneE164}`,
    external: true,
    icon: (
      <svg {...ICON}>
        <path d="M6.2 4h3l1.5 4-2 1.3a11 11 0 0 0 6 6l1.3-2 4 1.5v3a1.8 1.8 0 0 1-2 1.8C10.5 19 5 13.5 4.4 6a1.8 1.8 0 0 1 1.8-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "오시는 길",
    href: "/about/visit",
    icon: (
      <svg {...ICON}>
        <path d="M12 20.5s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function FloatingActions() {
  const pathname = usePathname();
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setNearFooter(e.isIntersecting), { rootMargin: "0px 0px -40px 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="빠른 연결"
      className={`quick-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-base px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] md:inset-x-auto md:px-0 md:pt-0 md:bottom-8 md:right-6 md:border-0 md:bg-transparent md:pb-0 md:transition-opacity min-[1360px]:right-3 ${
        nearFooter ? "md:pointer-events-none md:opacity-0" : ""
      }`}
    >
      {/*
       * 2026-12-05 G1: PC 는 컨테이너(1200) 바깥 여백에 들어가게 64px 원을 오른쪽 아래 세로로(1440 기준 여백 120 안).
       * 화면 폭 1360 미만이면 여백이 좁아 카카오톡 하나만 남긴다 — 전화는 머리말, 오시는 길은 홈 구간 · 메뉴에 있다.
       */}
      <ul className="grid grid-cols-3 gap-2 md:flex md:flex-col md:gap-2">
        {ITEMS.map((it) => {
          const cls = `flex h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] border text-small font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:size-16 md:flex-col md:gap-0.5 md:rounded-pill md:border md:leading-none md:tracking-[-0.02em] ${
            it.solid
              ? "border-kakao bg-kakao text-black/85 hover:bg-[#f5dc00] md:border-kakao md:hover:border-[#f5dc00] [&_svg]:text-black"
              : "border-line-muted bg-white text-primary hover:border-brand hover:text-accent md:border-line-muted md:bg-white md:hover:border-brand"
          }`;
          return (
            <li key={it.label} className={it.solid ? "" : "md:hidden min-[1360px]:block"}>
              {it.external ? (
                <a href={it.href} className={cls} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {it.icon}
                  <span>{it.label}</span>
                </a>
              ) : (
                <Link href={it.href} className={cls}>
                  {it.icon}
                  <span>{it.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
