import Link from "next/link";
import { Arrow } from "@/components/ui";
import { DOCS, DOC_GROUPS } from "@/lib/admin/docs";

export default function AdminHome() {
  return (
    <div className="flex max-w-[860px] flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-h2 text-primary">무엇을 고칠까요?</h1>
        <p className="text-body text-secondary">
          왼쪽 목록이나 아래 카드에서 문서를 고르세요. 저장하면 사이트가 다시 만들어지며, 반영까지 1~2분 걸립니다.
          영상 파일과 저서 표지는 여기서 올릴 수 없고 개발 담당에게 전달해 주세요.
        </p>
      </div>
      <Link href="/admin/photos" className="card flex flex-col gap-2 border-brand p-5 transition-colors hover:bg-tint">
        <span className="flex items-center justify-between text-lead text-primary">
          사진 바꾸기
          <Arrow />
        </span>
        <span className="text-small text-secondary">홈 · 병원소개 · 의료진 · 특수 프로그램 쪽 사진을 직접 고르고 설명 글을 고칩니다.</span>
      </Link>
      {DOC_GROUPS.map((g) => (
        <section key={g} className="flex flex-col gap-3">
          <h2 className="text-eyebrow text-accent">{g}</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {DOCS.filter((d) => d.group === g).map((d) => (
              <li key={d.id}>
                <Link href={`/admin/edit/${d.id}`} className="card flex h-full flex-col gap-2 p-5 transition-colors hover:border-line-muted">
                  <span className="flex items-center justify-between text-body text-primary">
                    {d.title}
                    <Arrow />
                  </span>
                  {d.note && <span className="text-caption text-tertiary">{d.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
