import { CLINIC } from "./clinic";

/**
 * 개인정보처리방침. 옛 사이트 `core/res/pop_privacy.php` 의 절 구성과 문장을
 * 유지했고, 사실이 틀린 곳(사업자·이용 목적·수집 항목)만 바로잡았다.
 * 홈페이지 폼은 닫혀 있어 상담은 카카오톡 채널과 전화로만 받는다.
 * 보유 기간 5년은 병원 회신값이다.
 */

export type PrivacySection = { heading: string; lines: string[] };

export const PRIVACY_UPDATED = "2026-09-02";

export const PRIVACY: PrivacySection[] = [
  {
    heading: "개인정보 수집과 이용 목적",
    lines: [
      "고객의 개인정보는 자발적으로 구체적으로 기입할 때만 수집하고 있습니다.",
      "이용자가 제공한 모든 정보는 아래 목적에 필요한 용도 이외로는 사용되지 않으며, 이용 목적이 변경될 때에는 사전 동의를 구합니다.",
      "이용 목적은 상담 답변 전달과 카카오톡과 전화를 통한 회신입니다.",
    ],
  },
  {
    heading: "개인정보 수집 항목",
    lines: [
      "홈페이지에는 개인정보를 입력하는 칸이 없습니다.",
      "상담은 카카오톡 채널과 전화로 받습니다. 그때 남기시는 이름과 연락처와 문의내용은 상담 답변에만 씁니다.",
      "선택 항목은 없습니다.",
    ],
  },
  {
    heading: "개인정보 보유와 이용 기간",
    lines: [
      `${CLINIC.legalName}은 상담 문의로 받은 개인정보를 접수일부터 5년간 보유하고, 기간이 지나면 지체 없이 파기합니다.`,
      "다만 관계 법령의 규정에 따라 보존할 필요가 있는 경우에는 그 법령에 따라 보관합니다.",
    ],
  },
  {
    heading: "동의를 거부할 권리",
    lines: [
      `${CLINIC.name} 홈페이지에서 수집하는 개인정보에 대해 동의를 거부할 권리가 있습니다.`,
      "동의를 거부하시면 상담이 일부 제한됩니다.",
    ],
  },
  {
    heading: "문의처",
    lines: [
      `${CLINIC.legalName} 사업자등록번호 ${CLINIC.businessNumber}`,
      CLINIC.address.full,
      `전화 ${CLINIC.telephone}`,
      `이메일 ${CLINIC.email}`,
    ],
  },
];
