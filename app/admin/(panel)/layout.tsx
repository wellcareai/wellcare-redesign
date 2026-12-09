import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { logout } from "@/lib/admin/actions";
import { isAdmin } from "@/lib/admin/auth";
import { DOCS, DOC_GROUPS, storageMode } from "@/lib/admin/docs";

export const metadata: Metadata = {
  title: { default: "관리", template: "%s | 웰케어클리닉 관리" },
  robots: { index: false, follow: false },
};

/** 로그인 확인 — 쿠키를 읽으니 Suspense 안에서 돈다 */
async function Gate({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const mode = storageMode();
  return (
    <Suspense fallback={<p className="admin min-h-svh px-5 py-10 text-[16px] text-tertiary">확인 중…</p>}>
      <Gate>
        <div className="admin flex min-h-svh flex-col lg:flex-row">
          {/* 2026-12-09: ERP 형 옆 메뉴 — 흰 바탕 · 오른쪽 선, 로고 줄 · 묶음 메뉴(AdminNav) · 맨 아래 저장 안내와 로그아웃. PC 에서는 화면에 붙어 따로 스크롤 */}
          <aside className="flex w-full shrink-0 flex-col gap-6 border-b border-line bg-white px-3 py-5 lg:sticky lg:top-0 lg:h-svh lg:w-[272px] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-6">
            <Link href="/admin" className="flex items-baseline gap-2.5 px-3">
              <span className="font-logo text-[20px] font-medium tracking-[0.02em] text-primary">WELLCARE</span>
              <span className="text-[16px] font-semibold text-secondary">홈페이지 관리</span>
            </Link>
            <AdminNav groups={DOC_GROUPS.map((g) => ({ name: g, docs: DOCS.filter((d) => d.group === g).map((d) => ({ id: d.id, title: d.title })) }))} />
            <div className="mt-auto flex flex-col gap-3 border-t border-line px-3 pt-4">
              <p className="text-[16px] leading-[1.5] text-tertiary">
                {mode === "github" ? "저장하면 깃허브에 커밋되고 1~2분 뒤 사이트에 반영됩니다." : "개발 모드: 저장하면 로컬 파일에 바로 씁니다."}
              </p>
              <form action={logout}>
                <button type="submit" className="flex min-h-[44px] w-full items-center justify-center rounded-[10px] border border-line text-[16px] font-semibold text-secondary transition-colors hover:border-line-muted hover:text-accent">
                  로그아웃
                </button>
              </form>
            </div>
          </aside>
          <div className="admin-main min-w-0 flex-1 px-4 py-6 md:px-6 lg:px-8 lg:py-7">{children}</div>
        </div>
      </Gate>
    </Suspense>
  );
}
