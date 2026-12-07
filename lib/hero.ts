/**
 * 홈 첫 화면 사진 줄 — 2026-12-06 히어로 디벨롭.
 * 사진 목록(photos.json: 자리 home.hero + 목록 home.hero.more)에 화면용 값만 얹는다: 세로 화면 자르기 위치.
 * 값은 사진 주소로 찾는다. photos.json 항목에 칸을 더하지 않는 까닭: 관리자 사진 바꾸기(applyPhotoOp 의 item)가 항목을 {src, alt} 로 새로 써서 다른 칸은 지워진다.
 * 관리자가 사진을 바꾸면(모르는 주소) 가운데로 자른다.
 * 2026-12-06 대표 "사진 밑에 순서 나오는 게 별로" → 공간 안내(번호 + 공간 이름) 줄을 없애 공간 이름도 뺐다.
 * Next · '@/…' 별칭을 쓰지 않는다 — tests/photo-logic.test.mjs 가 node --test 로 직접 불러온다.
 */
import type { Photo } from "./admin/photo-logic";

export type HeroSlide = Photo & { pos?: string; posLg?: string };

export const HERO_POS: Record<string, string> = {
  "/photos/home/hero.jpg": "62% 50%",
  "/photos/space/lounge-bar.jpg": "42% 50%",
  "/photos/space/consult-2.jpg": "38% 50%",
  "/photos/space/lounge-1.jpg": "34% 50%",
};

/** 첫 장 + 이어지는 장 → 화면에 쓸 사진 줄. 빈 사진은 뺀다 */
export function heroSlides(first: Photo, more: Photo[]): HeroSlide[] {
  return [first, ...more].filter((p) => p.src).map((p) => ({ src: p.src, alt: p.alt, pos: HERO_POS[p.src] }));
}
