import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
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
    <Suspense fallback={<p className="px-5 py-10 text-small text-tertiary">확인 중…</p>}>
      <Gate>
        <div className="flex min-h-[80vh] flex-col lg:flex-row">
          <aside className="flex w-full shrink-0 flex-col gap-6 border-b border-line bg-footer px-5 py-6 lg:w-[280px] lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
            <div className="flex items-center justify-between">
              <Link href="/admin" className="flex flex-col">
                <span className="font-logo text-[18px] font-medium text-primary">WELLCARE</span>
                <span className="text-caption text-tertiary">홈페이지 관리</span>
              </Link>
              <form action={logout}>
                <button type="submit" className="text-small text-secondary hover:text-accent">
                  로그아웃
                </button>
              </form>
            </div>
            <nav className="flex flex-col gap-5" aria-label="편집할 문서">
              <Link href="/admin/photos" className="text-body font-semibold text-primary hover:text-accent">
                사진 바꾸기
              </Link>
              {DOC_GROUPS.map((g) => (
                <div key={g} className="flex flex-col gap-1.5">
                  <p className="text-label font-semibold text-accent">{g}</p>
                  {DOCS.filter((d) => d.group === g).map((d) => (
                    <Link key={d.id} href={`/admin/edit/${d.id}`} className="text-small text-primary hover:text-accent">
                      {d.title}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
            <p className="text-caption text-tertiary">
              {mode === "github" ? "저장하면 깃허브에 커밋되고 1~2분 뒤 사이트에 반영됩니다." : "개발 모드: 저장하면 로컬 파일에 바로 씁니다."}
            </p>
          </aside>
          <div className="min-w-0 flex-1 px-5 py-8 lg:px-10">{children}</div>
        </div>
      </Gate>
    </Suspense>
  );
}
