"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitPartnership, type PartnerField, type PartnerState } from "@/lib/partnership";

/*
 * 제휴 문의 양식 — 서버 액션(lib/partnership.ts)으로 검증 · 발송. 오류는 칸 바로 아래, 입력은 그대로 남는다.
 * 보내는 중에는 버튼을 막아 두 번 보내지 않게 하고, 접수되면 양식 대신 접수 안내를 보인다.
 */

const INITIAL: PartnerState = { status: "idle", errors: {}, values: {} };

const INPUT =
  "w-full rounded-sm border bg-white px-4 py-3 text-body-16 text-primary outline-none transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30";

type TextField = Exclude<PartnerField, "consent">;

const FIELDS: { name: TextField; label: string; type?: string; autoComplete?: string; inputMode?: "tel" | "email" }[] = [
  { name: "org", label: "회사 · 기관명", autoComplete: "organization" },
  { name: "name", label: "담당자", autoComplete: "name" },
  { name: "phone", label: "연락처", type: "tel", autoComplete: "tel", inputMode: "tel" },
  { name: "email", label: "이메일", type: "email", autoComplete: "email", inputMode: "email" },
];

export default function PartnershipForm() {
  const [state, action, pending] = useActionState(submitPartnership, INITIAL);

  if (state.status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-card bg-paper p-6 md:p-8">
        <p className="text-h3 text-primary">문의가 접수되었습니다.</p>
        <p className="text-body-16 text-secondary">담당자가 연락드립니다.</p>
      </div>
    );
  }

  const err = (f: PartnerField) => state.errors[f];
  const border = (f: PartnerField) => (err(f) ? "border-[#b4453a]" : "border-line");
  const errorId = (f: PartnerField) => `partner-${f}-error`;

  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-sm border border-[#b4453a] bg-white px-4 py-3 text-body-16 text-[#9c3a30]">
          {state.message}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label htmlFor={`partner-${f.name}`} className="text-body font-semibold text-primary">
              {f.label} <span className="text-[#9c3a30]">*</span>
            </label>
            <input
              id={`partner-${f.name}`}
              name={f.name}
              type={f.type ?? "text"}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              required
              defaultValue={state.values[f.name] ?? ""}
              aria-invalid={!!err(f.name)}
              aria-describedby={err(f.name) ? errorId(f.name) : undefined}
              className={`${INPUT} ${border(f.name)}`}
            />
            {err(f.name) && (
              <p id={errorId(f.name)} className="text-small text-[#9c3a30]">
                {err(f.name)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="partner-message" className="text-body font-semibold text-primary">
          문의 내용 <span className="text-[#9c3a30]">*</span>
        </label>
        <textarea
          id="partner-message"
          name="message"
          required
          rows={7}
          defaultValue={state.values.message ?? ""}
          aria-invalid={!!err("message")}
          aria-describedby={err("message") ? errorId("message") : undefined}
          className={`${INPUT} ${border("message")} min-h-[180px] leading-[1.6]`}
        />
        {err("message") && (
          <p id={errorId("message")} className="text-small text-[#9c3a30]">
            {err("message")}
          </p>
        )}
      </div>

      {/* 자동 입력 걸러내기 — 사람에게는 보이지 않는다 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="partner-website">홈페이지</label>
        <input id="partner-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-body-16 text-primary">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!err("consent")}
            aria-describedby={err("consent") ? errorId("consent") : undefined}
            className="mt-1 size-5 shrink-0 accent-[var(--color-brand)]"
          />
          <span>
            개인정보 수집 · 이용에 동의합니다. (필수){" "}
            <Link href="/privacy" target="_blank" className="font-semibold text-accent underline underline-offset-4">
              개인정보처리방침 보기
            </Link>
          </span>
        </label>
        {err("consent") && (
          <p id={errorId("consent")} className="text-small text-[#9c3a30]">
            {err("consent")}
          </p>
        )}
      </div>

      <button type="submit" disabled={pending} aria-disabled={pending} className="btn btn-lg btn-brand self-start disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "보내는 중…" : "문의 보내기"}
      </button>
    </form>
  );
}
