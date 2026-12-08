import data from "@/content/data/non-covered.json";

/**
 * 비급여 진료비용 고지. 옛 사이트의 고지표를 그대로 옮겼다 — 일곱 분류
 * 스물한 항목. 값은 `content/data/non-covered.json`(관리 쪽에서 병원이 고친다, 12-08). 항목명의 가운뎃점
 * (`처치·시술`, `[주의·기억]`)도 법정 고지의 표기이므로 그대로 둔다.
 */

export type NonCoveredItem = {
  name: string;
  /** 원본 표기 그대로다. 최소와 최대가 같으면 하나만 적는다 */
  min: number;
  max: number;
};

export type NonCoveredGroup = { category: string; items: NonCoveredItem[] };

/** 원본 표의 기준일이다. 이 값이 없으면 고지로서 뜻이 약해진다 */
export const NON_COVERED_BASE: string = data.baseDate;

export const NON_COVERED: NonCoveredGroup[] = data.groups.map((g) => ({ category: g.groupName, items: g.items }));

/** 최소와 최대가 같으면 하나만, 다르면 범위로 적는다 */
export function priceLabel(item: NonCoveredItem): string {
  const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
  return item.min === item.max ? won(item.min) : `${won(item.min)} ~ ${won(item.max)}`;
}
