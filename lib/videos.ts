/**
 * 웰케어TV — 유튜브 영상 28편.
 *
 * 병원 데이터베이스 덤프(2026-08-13, youtube·movie 표)에서 꺼낸 전수다. 제목은 병원이
 * 채널에 올린 그대로 두고 손으로 고치지 않는다. `held` 는 의료법 제56조·약사법에
 * 걸릴 수 있어 병원이 다듬거나 뺄 후보로 적어 둔 사유다 — 2026-08-26 판정으로
 * 걸리는 일곱도 싣는다(채널과 옛 사이트에 이미 공개된 제목).
 *
 * 값은 `content/data/videos.json` 에 있고 admin 에서 고친다.
 * 순서는 최신 먼저. 첫 편이 대표 영상이다(피그마 314:5390).
 * 썸네일은 유튜브에서 받아 `public/videos/<id>.jpg` 에 둔다 — 바깥 요청을 만들지 않는다.
 */

import data from "@/content/data/videos.json";

export const TV = { channelUrl: data.channelUrl, channelName: data.channelName };

export type Video = {
  /** 유튜브 영상 id */
  id: string;
  title: string;
  /** 병원이 게시판에서 붙인 분류 코드 */
  categories: string[];
  /** 옛 사이트가 이 영상을 붙여 두었던 기능의학 쪽 slug */
  pages: string[];
  /** 감수 후보 사유 */
  held?: string;
};

export const VIDEOS = data.videos as Video[];

/** 대표 영상 — 피그마 "대표 영상 (thum2)". 디자인이 쓴 표지 이미지는 /photos/hub/featured.jpg */
export const FEATURED = VIDEOS[0];
export const FEATURED_COVER: string = data.featuredCover;

export function thumb(id: string): string {
  return `/videos/${id}.jpg`;
}

export function watchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function videosFor(slug: string): Video[] {
  return VIDEOS.filter((v) => v.pages.includes(slug));
}
