"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

/**
 * 관리 쪽 왼쪽 메뉴 — 2026-12-09 사용자 요청(ERP 형 옆 메뉴 참고: 작은 묶음 이름 · 그림 + 이름 줄 · 접히는 하위 목록 · 지금 쪽은 옅은 면).
 * 문서가 여럿인 묶음은 접었다 펴고(지금 보는 문서의 묶음은 열려 있다), 하나뿐인 묶음은 바로 가는 줄.
 * 문서 목록(lib/admin/docs.ts)은 서버 전용이라 부르는 쪽(layout)이 값만 넘긴다.
 */

export type NavGroup = { name: string; docs: { id: string; title: string }[] };

const I = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const ICONS: Record<string, React.ReactNode> = {
  home: (
    <svg {...I}>
      <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4v-9.5Z" />
    </svg>
  ),
  photo: (
    <svg {...I}>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 4" />
    </svg>
  ),
  사진: (
    <svg {...I}>
      <path d="M8 4 4 8v12h16V4H8Z" />
      <path d="M8 4v4H4M9 13h6M9 16.5h4" />
    </svg>
  ),
  "병원 정보": (
    <svg {...I}>
      <path d="M5 20V5h14v15M3 20h18M12 8v5M9.5 10.5h5M10 20v-3.5h4V20" />
    </svg>
  ),
  "프로그램 목록": (
    <svg {...I}>
      <path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20" />
      <circle cx="4.5" cy="6.5" r="0.9" />
      <circle cx="4.5" cy="12" r="0.9" />
      <circle cx="4.5" cy="17.5" r="0.9" />
    </svg>
  ),
  "진료 분야 원고": (
    <svg {...I}>
      <path d="M6 3.5h9l4 4V20.5H6v-17Z" />
      <path d="M15 3.5v4h4M9 12h7M9 15.5h7" />
    </svg>
  ),
  "특수 프로그램 원고": (
    <svg {...I}>
      <path d="m12 3.5 2.4 5.3 5.6.7-4.1 3.9 1.1 5.6-5-2.8-5 2.8 1.1-5.6L4 9.5l5.6-.7L12 3.5Z" />
    </svg>
  ),
  검사: (
    <svg {...I}>
      <path d="M9.5 3.5h5M10.5 3.5v6L5 19a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 19l-5.5-9.5v-6M8 15h8" />
    </svg>
  ),
  의료진: (
    <svg {...I}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5" />
    </svg>
  ),
  웰케어TV: (
    <svg {...I}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m10.5 9.5 4.5 2.5-4.5 2.500v-5Z" />
    </svg>
  ),
  저서: (
    <svg {...I}>
      <path d="M12 6.500C10 5 7 4.5 4 5v13.500c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.500V5c-3-.5-6 0-8 1.500ZM12 6.500V20" />
    </svg>
  ),
  비용: (
    <svg {...I}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M3.5 10.500h17M7 14.500h4" />
    </svg>
  ),
};

const FALLBACK = ICONS["진료 분야 원고"];

const ROW = "flex min-h-[44px] w-full items-center gap-3 rounded-[10px] px-3 text-[16px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink";
const ON = "bg-tint font-semibold text-accent";
const OFF = "text-primary hover:bg-tint/60";

function Caret({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={`ml-auto shrink-0 transition-transform ${open ? "rotate-90" : ""}`}>
      <path d="m6 3.5 4.5 4.500L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AdminNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const hrefOf = (id: string) => `/admin/edit/${id}`;
  const activeGroup = groups.find((g) => g.docs.some((d) => pathname === hrefOf(d.id)))?.name;
  // 사용자가 직접 펴고 접은 묶음. 지금 보는 문서의 묶음은 여기에 없어도 열려 있다
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  return (
    <nav className="flex flex-col gap-6" aria-label="관리 메뉴">
      <div className="flex flex-col gap-0.5">
        <p className="px-3 pb-1.5 text-[16px] text-tertiary">홈</p>
        <Link href="/admin" aria-current={pathname === "/admin" ? "page" : undefined} className={`${ROW} ${pathname === "/admin" ? ON : OFF}`}>
          {ICONS.home}
          관리 홈
        </Link>
        <Link href="/admin/photos" aria-current={pathname === "/admin/photos" ? "page" : undefined} className={`${ROW} ${pathname === "/admin/photos" ? ON : OFF}`}>
          {ICONS.photo}
          사진 바꾸기
        </Link>
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="px-3 pb-1.5 text-[16px] text-tertiary">문서</p>
        {groups.map((g) => {
          const icon = ICONS[g.name] ?? FALLBACK;
          if (g.docs.length === 1) {
            const d = g.docs[0];
            const here = pathname === hrefOf(d.id);
            return (
              <Link key={g.name} href={hrefOf(d.id)} aria-current={here ? "page" : undefined} className={`${ROW} ${here ? ON : OFF}`} title={d.title}>
                {icon}
                {g.name}
              </Link>
            );
          }
          const hasActive = g.name === activeGroup;
          const open = toggled[g.name] ?? hasActive;
          const panel = `admin-nav-${g.docs[0].id.replace(/\W/g, "-")}`;
          return (
            <div key={g.name} className="flex flex-col">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => setToggled((t) => ({ ...t, [g.name]: !open }))}
                className={`${ROW} text-left ${hasActive && !open ? ON : hasActive ? "font-semibold text-accent hover:bg-tint/60" : OFF}`}
              >
                {icon}
                {g.name}
                <Caret open={open} />
              </button>
              <ul id={panel} hidden={!open} className="ml-[21px] mt-0.5 flex flex-col gap-0.5 border-l border-line pl-3">
                {g.docs.map((d) => {
                  const here = pathname === hrefOf(d.id);
                  return (
                    <li key={d.id}>
                      <Link href={hrefOf(d.id)} aria-current={here ? "page" : undefined} className={`flex min-h-[40px] items-center rounded-[10px] px-3 py-1.5 text-[16px] leading-[1.4] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${here ? ON : "text-secondary hover:bg-tint/60 hover:text-primary"}`}>
                        {d.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
