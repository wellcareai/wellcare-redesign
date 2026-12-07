"use server";

/**
 * 기업 · 기관 제휴 문의 — 2026-12-04 11-30 요청서 8-2. 서버에서 검증하고, 메일은 Resend HTTP API(fetch)로 보낸다(새 패키지 없음).
 * 환경변수: RESEND_API_KEY(없으면 접수하지 않고 전화 안내 오류), PARTNER_MAIL_TO(기본 wellcareclinic@naver.com),
 * PARTNER_MAIL_FROM(Resend 에서 인증한 보내는 주소, 기본 onboarding@resend.dev — 인증 도메인이 없으면 Resend 계정 주인에게만 간다).
 */

export type PartnerField = "org" | "name" | "phone" | "email" | "message" | "consent";
export type PartnerState = {
  status: "idle" | "error" | "sent";
  message?: string;
  errors: Partial<Record<PartnerField, string>>;
  values: Partial<Record<Exclude<PartnerField, "consent">, string>>;
};

const NO_MAIL = "지금은 온라인 접수를 받을 수 없어요. 02-2135-8360으로 연락해 주세요.";

export async function submitPartnership(_prev: PartnerState, form: FormData): Promise<PartnerState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = { org: get("org"), name: get("name"), phone: get("phone"), email: get("email"), message: get("message") };

  // 사람 눈에 안 보이는 칸 — 채워져 있으면 자동 입력으로 보고 조용히 끝낸다
  if (get("website")) return { status: "sent", errors: {}, values: {} };

  const errors: PartnerState["errors"] = {};
  if (!values.org) errors.org = "회사 · 기관명을 적어 주세요.";
  else if (values.org.length > 100) errors.org = "100자 안으로 적어 주세요.";
  if (!values.name) errors.name = "담당자 이름을 적어 주세요.";
  else if (values.name.length > 50) errors.name = "50자 안으로 적어 주세요.";
  if (!values.phone) errors.phone = "연락처를 적어 주세요.";
  else if (!/^[0-9+()\-\s]{8,20}$/.test(values.phone)) errors.phone = "숫자와 - 로 적어 주세요. 예: 02-2135-8360";
  if (!values.email) errors.email = "이메일을 적어 주세요.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 120) errors.email = "이메일 형식을 확인해 주세요.";
  if (!values.message) errors.message = "문의 내용을 적어 주세요.";
  else if (values.message.length > 3000) errors.message = "3000자 안으로 적어 주세요.";
  if (form.get("consent") !== "on") errors.consent = "개인정보 수집 · 이용에 동의해 주세요.";

  if (Object.keys(errors).length) return { status: "error", message: "입력한 내용을 확인해 주세요.", errors, values };

  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "error", message: NO_MAIL, errors: {}, values };

  const to = process.env.PARTNER_MAIL_TO || "wellcareclinic@naver.com";
  const from = process.env.PARTNER_MAIL_FROM || "onboarding@resend.dev";
  const text = [
    `회사 · 기관명: ${values.org}`,
    `담당자: ${values.name}`,
    `연락처: ${values.phone}`,
    `이메일: ${values.email}`,
    "",
    "문의 내용:",
    values.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: `웰케어클리닉 홈페이지 <${from}>`, to: [to], reply_to: values.email, subject: `[제휴 문의] ${values.org} · ${values.name}`, text }),
      cache: "no-store",
    });
    if (!res.ok) return { status: "error", message: NO_MAIL, errors: {}, values };
  } catch {
    return { status: "error", message: NO_MAIL, errors: {}, values };
  }

  return { status: "sent", errors: {}, values: {} };
}
