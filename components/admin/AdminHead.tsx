/** 관리 쪽 쪽 머리 — 작은 묶음 이름 · 큰 제목 · 설명, 오른쪽에 버튼 자리 (2026-12-09 ERP 형 틀) */
export default function AdminHead({ group, title, desc, actions }: { group?: string; title: string; desc?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
      <div className="flex min-w-0 flex-col gap-1">
        {group && <p className="text-[16px] font-semibold text-accent">{group}</p>}
        <h1 className="font-[family-name:var(--font-display)] text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-primary md:text-[30px]">{title}</h1>
        {desc && <div className="max-w-[820px] text-[16px] leading-[1.6] text-secondary">{desc}</div>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** 안내 상자 — 옅은 면 */
export function AdminNote({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[980px] rounded-[10px] border border-tint-strong bg-tint px-4 py-3 text-[16px] leading-[1.6] text-secondary">{children}</div>;
}
