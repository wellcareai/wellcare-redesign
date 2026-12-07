"use server";

import { redirect } from "next/navigation";
import { checkPassword, clearSession, isAdmin, setSession } from "./auth";
import { findDoc, readDoc, writeDoc } from "./docs";

export type LoginState = { error?: string } | null;

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const pw = String(form.get("password") ?? "");
  if (!checkPassword(pw)) return { error: "비밀번호가 맞지 않습니다." };
  await setSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await clearSession();
  redirect("/admin/login");
}

export type SaveResult = { ok: true; message: string } | { ok: false; message: string };

/** 편집기가 보낸 JSON 을 검사해서 저장소에 쓴다 */
export async function saveDoc(id: string, text: string, sha: string | undefined, memo: string): Promise<SaveResult> {
  if (!(await isAdmin())) return { ok: false, message: "로그인이 풀렸습니다. 다시 로그인해 주세요." };
  const meta = findDoc(id);
  if (!meta) return { ok: false, message: "모르는 문서입니다." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, message: "JSON 이 깨져 있습니다. 괄호나 따옴표를 확인해 주세요." };
  }
  // 원래 모양(최상위 키)을 지키는지 — 편집기는 키를 더하거나 빼지 않는다
  const current = JSON.parse((await readDoc(meta)).text) as unknown;
  if (shape(current) !== shape(parsed)) {
    return { ok: false, message: "문서의 큰 틀(최상위 항목)이 달라졌습니다. 원본 JSON 편집에서 항목 이름을 바꾸지 마세요." };
  }

  const pretty = JSON.stringify(parsed, null, 2) + "\n";
  const message = `admin: ${meta.title} 수정${memo.trim() ? ` — ${memo.trim().slice(0, 120)}` : ""}`;
  try {
    const r = await writeDoc(meta, pretty, message, sha);
    return {
      ok: true,
      message:
        r.mode === "github"
          ? `저장했습니다 (커밋 ${r.commit ?? ""}). 1~2분 뒤 사이트에 반영됩니다.`
          : "로컬 파일에 저장했습니다 (개발 모드).",
    };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "저장하지 못했습니다." };
  }
}

function shape(v: unknown): string {
  if (Array.isArray(v)) return "[]";
  if (v && typeof v === "object") return Object.keys(v as object).sort().join(",");
  return typeof v;
}
