import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { adminEnabled, isAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "관리자 로그인", robots: { index: false, follow: false } };

async function Gate() {
  if (!adminEnabled()) {
    return (
      <p className="max-w-[420px] text-body text-secondary">
        관리 기능이 꺼져 있습니다. 배포 환경변수에 <code>ADMIN_PASSWORD</code> 를 넣어야 열립니다.
      </p>
    );
  }
  if (await isAdmin()) redirect("/admin");
  return <LoginForm />;
}

export default function AdminLogin() {
  return (
    <div className="admin flex min-h-svh flex-col items-center justify-center gap-7 px-5 py-20">
      <div className="flex flex-col items-center gap-1">
        <span className="font-logo text-[22px] font-medium text-primary">WELLCARE</span>
        <span className="text-[16px] font-semibold text-secondary">홈페이지 관리</span>
      </div>
      <Suspense fallback={<p className="text-small text-tertiary">확인 중…</p>}>
        <Gate />
      </Suspense>
    </div>
  );
}
