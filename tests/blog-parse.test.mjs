// 블로그 RSS 파싱 시험 — 2026-12-06 홈 칼럼
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseBlogRss, pickColumns } from "../lib/blog-parse.ts";

const item = (title, category, img) => `<item><title><![CDATA[${title}]]></title><link><![CDATA[https://blog.naver.com/wellcareclinic/1?fromRss=true]]></link><category><![CDATA[${category}]]></category><pubDate>Wed, 25 Nov 2026 13:00:00 +0900</pubDate><description><![CDATA[${img ? `<img src="${img}">` : ""}본문 &amp; 내용]]></description></item>`;
const xml = `<rss><channel>${[
  item("클래스 안내", "웰케어 라이프", "https://blogthumb.pstatic.net/a.png?type=s3"),
  item("검사 이야기 &amp; 상담", "기능의학 검사", "https://blogthumb.pstatic.net/b.png?type=s3"),
  item("병원 공지", "웰케어 소식"),
  item("식단 이야기", "장 건강·다이어트", "https://example.com/x.png"),
].join("")}</channel></rss>`;

test("칼럼 — 빼는 분류를 건너뛰고, 대표 사진 · 날짜 · 링크를 읽는다", () => {
  const posts = parseBlogRss(xml, 3, ["웰케어 라이프", "웰케어 소식"]);
  assert.deepEqual(posts.map((p) => p.title), ["검사 이야기 & 상담", "식단 이야기"]);
  assert.equal(posts[0].thumb, "https://blogthumb.pstatic.net/b.png?type=s3");
  assert.equal(posts[1].thumb, undefined); // 네이버 썸네일 서버가 아니면 쓰지 않는다
  assert.equal(posts[0].date, "2026.11.25");
  assert.equal(posts[0].href, "https://blog.naver.com/wellcareclinic/1");
  assert.equal(parseBlogRss(xml, 2).length, 2);
  assert.equal(parseBlogRss("<rss></rss>").length, 0);
});
test("칼럼 고르기 — 사진 있는 글 먼저, 모자라면 사진 없는 글로 채우고, 순서는 최신순 그대로", () => {
  const P = (t, thumb) => ({ title: t, href: t, date: "", thumb });
  const posts = [P("a", "x"), P("b"), P("c", "x"), P("d", "x"), P("e", "x")];
  assert.deepEqual(pickColumns(posts, 3).map((p) => p.title), ["a", "c", "d"]);
  assert.deepEqual(pickColumns([P("a"), P("b", "x")], 3).map((p) => p.title), ["a", "b"]);
  assert.deepEqual(pickColumns([P("a"), P("b"), P("c", "x")], 2).map((p) => p.title), ["a", "c"]);
});