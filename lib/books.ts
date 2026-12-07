/**
 * 저서 아홉 — 표지 + 병원 게시판 소개글.
 *
 * 순서와 묶음은 피그마 "리디자인 · 콘텐츠 허브" (314:5429 김경철 저 / 314:5446 공동 저서 / 314:5463) 를 따른다.
 * 소개글(`body`)은 병원 게시판(pds 표, 2026-08-13 덤프)에 올린 글 그대로라 고치지 않는다.
 * 한 권(당신이 잘 잤으면 좋겠습니다)은 게시판에 소개글이 없어 상세 쪽을 열지 않는다.
 * `note` 는 옛 디자인 원본이 표지 아래 달던 한 줄이고, 없는 권은 비워 둔다.
 *
 * 값은 `content/data/books.json` 에 있고 admin 에서 고친다.
 * 표지는 `public/photos/books/book-<slug>.jpg`. 일곱 권은 온라인 서점 고해상 표지(2026-10-07),
 * 두 권(sleep, functional)은 원본 그대로다. 표지와 소개글의 짝은 표지에 인쇄된 제목으로 확인했다.
 */
import data from "@/content/data/books.json";

export type BookKind = "저서" | "공동 저서";

export type BookEntry = {
  /** 주소와 표지 파일 이름 */
  slug: string;
  title: string;
  kind: BookKind;
  cover: { src: string; width: number; height: number };
  /** 표지 아래 한 줄 */
  note: string;
  /** 게시판 소개글 문단. 비어 있으면 상세 쪽이 없다 */
  body: string[];
  /** 게시판에 올린 날 */
  posted: string;
};

export const BOOKS = data as BookEntry[];

/** 상세 쪽을 여는 권 — 소개글이 있는 여덟 */
export const BOOK_SLUGS = BOOKS.filter((b) => b.body.length > 0).map((b) => b.slug);

export function getBook(slug: string): BookEntry | undefined {
  return BOOKS.find((b) => b.slug === slug);
}

export function bookHref(book: BookEntry): string | undefined {
  return book.body.length > 0 ? `/about/works/${book.slug}` : undefined;
}
