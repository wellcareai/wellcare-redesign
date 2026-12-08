import IntlPage, { intlMetadata } from "@/components/IntlPage";

/* 외국어 안내 한 쪽 — 본문은 components/IntlPage.tsx, 번역은 lib/intl-content.ts */
export const metadata = intlMetadata("ja");

export default function Page() {
  return <IntlPage locale="ja" />;
}
