"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/lib/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);
  return (
    <form action={action} className="card flex w-full max-w-[360px] flex-col gap-4 p-7">
      <label className="flex flex-col gap-2 text-small text-secondary">
        비밀번호
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          className="border border-line-strong px-3 py-2.5 text-body text-primary outline-none focus:border-accent"
        />
      </label>
      {state?.error && <p className="text-small text-[#b4453a]">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-solid justify-center disabled:opacity-60">
        {pending ? "확인 중…" : "들어가기"}
      </button>
    </form>
  );
}
