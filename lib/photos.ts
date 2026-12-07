/**
 * 화면 사진 원장 — `content/data/photos.json` 하나가 사진 경로 · 설명(alt)의 원본이다 (2026-12-04 작업 F).
 * 관리자 /admin/photos 에서 사진을 바꾸면 이 파일이 고쳐진다. 화면은 자리 id 로만 사진을 찾는다.
 * 저서 표지 · 영상 썸네일은 여기 없다(외부 자료).
 */

import data from "@/content/data/photos.json";
import type { Photo, PhotoList, PhotoSlot, PhotosDoc } from "./admin/photo-logic";

export const PHOTOS = data as PhotosDoc;

/** 자리 사진 — 없는 자리면 빈 사진(화면은 단색 면으로 그린다) */
export function photo(id: string): Photo {
  const s: PhotoSlot | undefined = PHOTOS.slots.find((x) => x.id === id);
  return s ? { src: s.src, alt: s.alt } : { src: "", alt: "" };
}

/** 사진이 있으면 그 사진, 비어 있으면 undefined */
export function photoOrNone(id: string): Photo | undefined {
  const p = photo(id);
  return p.src ? p : undefined;
}

export function photoList(id: string): Photo[] {
  const l: PhotoList | undefined = PHOTOS.lists.find((x) => x.id === id);
  return l?.items ?? [];
}
