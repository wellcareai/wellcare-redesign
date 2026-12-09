"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/lib/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);
  return (
    <form action={action} className="admin-panel flex w-full max-w-[380px] flex-col gap-4 p-7">
      <label className="flex flex-col gap-2 text-small text-secondary">
        비밀번호
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          className="rounded-sm border border-[#d5dae1] px-3 py-2.5 text-[16px] text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </label>
      {state?.error && <p className="text-small text-[#b4453a]">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-brand justify-center disabled:opacity-60">
        {pending ? "확인 중…" : "들어가기"}
      </button>
    </form>
  );
}
