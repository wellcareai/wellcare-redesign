import { CLINIC, OPENING_HOURS, SITE_URL, SOCIAL } from "./clinic";

/** schema.org FAQPage — 진료 분야 쪽의 자주 묻는 질문 (요청서 2-7). 답의 줄은 공백으로 잇는다 */
export function faqJsonLd(items: { question: string; answer: string[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") },
    })),
  };
}

/** schema.org MedicalClinic — 전체 쪽에 공통으로 심는 JSON-LD */
export function clinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#clinic`,
    name: CLINIC.name,
    alternateName: CLINIC.legalName,
    url: SITE_URL,
    telephone: CLINIC.telephoneE164,
    faxNumber: CLINIC.fax,
    email: CLINIC.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.locality,
      addressRegion: CLINIC.address.region,
      addressCountry: CLINIC.address.country,
    },
    hasMap: CLINIC.mapUrl,
    openingHoursSpecification: OPENING_HOURS.map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: o.days,
      opens: o.opens,
      closes: o.closes,
    })),
    sameAs: SOCIAL.map((s) => s.href),
    medicalSpecialty: ["https://schema.org/PrimaryCare"],
  };
}
