import Link from "next/link";
import AdminHead from "@/components/admin/AdminHead";
import { Chevron } from "@/components/ui";
import { DOCS, DOC_GROUPS } from "@/lib/admin/docs";

/* 관리 홈 — 2026-12-09 ERP 형 틀: 묶음마다 흰 판 하나, 그 안에 문서 줄(이름 · 설명 · 꺾쇠) */
const ROW = "flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f6f7f9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink";

export default function AdminHome() {
  return (
    <div className="flex max-w-[980px] flex-col gap-6">
      <AdminHead
        title="무엇을 고칠까요?"
        desc="왼쪽 메뉴나 아래 목록에서 문서를 고르세요. 저장하면 사이트가 다시 만들어지며, 반영까지 1~2분 걸립니다. 영상 파일과 저서 표지는 여기서 올릴 수 없고 개발 담당에게 전달해 주세요."
      />
      <Link href="/admin/photos" className={`admin-panel ${ROW}`}>
        <span className="flex flex-col gap-1">
          <span className="text-[18px] font-bold text-primary">사진 바꾸기</span>
          <span className="text-[16px] text-secondary">홈 · 병원소개 · 의료진 · 특수 프로그램 쪽 사진을 직접 고르고 설명 글을 고칩니다.</span>
        </span>
        <Chevron size={18} className="shrink-0 text-accent" />
      </Link>
      {DOC_GROUPS.map((g) => (
        <section key={g} className="flex flex-col gap-2">
          <h2 className="px-1 text-[16px] font-semibold text-secondary">{g}</h2>
          <ul className="admin-panel overflow-hidden">
            {DOCS.filter((d) => d.group === g).map((d, i) => (
              <li key={d.id} className={i ? "border-t border-line" : ""}>
                <Link href={`/admin/edit/${d.id}`} className={ROW}>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-[17px] font-semibold text-primary">{d.title}</span>
                    {d.note && <span className="text-[16px] leading-[1.5] text-tertiary">{d.note}</span>}
                  </span>
                  <Chevron size={18} className="shrink-0 text-tertiary" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
