import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * admin 잠금 — 공용 비밀번호 하나(ADMIN_PASSWORD).
 * 맞으면 비밀번호에서 파생한 HMAC 토큰을 httpOnly 쿠키로 둔다. 비밀번호를 바꾸면 모든 로그인이 풀린다.
 */

const COOKIE = "wc_admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30일

function password(): string | undefined {
  const p = process.env.ADMIN_PASSWORD;
  return p && p.length >= 4 ? p : undefined;
}

function token(p: string): string {
  return createHmac("sha256", `${p}::${process.env.ADMIN_SECRET ?? "wellcare-admin"}`).update("session-v1").digest("hex");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** 환경변수가 없으면 admin 자체가 꺼진다 */
export function adminEnabled(): boolean {
  return password() !== undefined;
}

export async function isAdmin(): Promise<boolean> {
  const p = password();
  if (!p) return false;
  const c = (await cookies()).get(COOKIE)?.value;
  return !!c && same(c, token(p));
}

export function checkPassword(input: string): boolean {
  const p = password();
  return !!p && same(input, p);
}

export async function setSession(): Promise<void> {
  const p = password();
  if (!p) return;
  (await cookies()).set(COOKIE, token(p), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
