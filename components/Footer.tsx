import Link from "next/link";
import { CLINIC, SOCIAL } from "@/lib/clinic";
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
  return (
    <footer className="bg-ink text-white">
      <div className="wrap flex flex-col gap-8 pb-10 pt-12 lg:gap-16 lg:pb-12 lg:pt-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:gap-6">
            <Link href="/" className="rounded-sm text-[20px] font-bold leading-[1.4] text-white hover:underline hover:underline-offset-4">
              {CLINIC.name}
            </Link>
            <address className="flex flex-col items-start gap-2 not-italic">
              <span className="text-body text-white">{CLINIC.address.full}</span>
              <a href={`tel:${CLINIC.telephoneE164}`} aria-label={`전화 ${CLINIC.telephone}`} className="text-[24px] font-bold leading-[1.4] tabular-nums text-white underline-offset-4 hover:underline">
                {CLINIC.telephone}
              </a>
            </address>
          </div>

          <nav aria-label="바닥글 메뉴" className="grid grid-cols-2 gap-x-6 text-small text-white lg:col-span-4 lg:col-start-9">
            {FOOTER_LINKS.map((col, i) => (
              <ul key={i} className="flex flex-col">
                {col.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-9 items-center underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/20 pt-6 text-small lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-2">
            <dl className="flex flex-wrap gap-x-5 gap-y-1">
              {LEGAL.map(([k, v]) => (
                <div key={k} className="flex gap-1.5">
                  <dt className="text-white/65">{k}</dt>
                  <dd className="text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-white/65">Copyright ⓒ WellCare Clinic</p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <Link href="/terms" className="text-white/85 underline-offset-4 hover:underline">
              이용약관
            </Link>
            <Link href="/privacy" className="font-semibold text-white underline-offset-4 hover:underline">
              개인정보처리방침
            </Link>
            <div className="flex gap-2 text-white">
              {SOCIAL.map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-white/75">
                  <SocialIcon k={s.key} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
