// 사진 관리 순수 규칙 시험 — `node --test tests/` (Node 23.6+ 는 .ts 를 그대로 불러온다)
import assert from "node:assert/strict";
import { test } from "node:test";
import { ALT_REQUIRED, applyPhotoOp, isOwnUpload, sniffImage, uploadPath } from "../lib/admin/photo-logic.ts";
import { HERO_POS, heroSlides } from "../lib/hero.ts";
import { readFileSync } from "node:fs";

const bytes = (...xs) => new Uint8Array(xs);

test("파일 앞 바이트로 종류를 가린다", () => {
  assert.equal(sniffImage(bytes(0xff, 0xd8, 0xff, 0xe0)), "jpg");
  assert.equal(sniffImage(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0)), "png");
  assert.equal(sniffImage(bytes(0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50)), "webp");
  // 확장자만 .jpg 인 글자 파일, GIF, 빈 파일은 거절
  assert.equal(sniffImage(new TextEncoder().encode("<svg></svg>")), null);
  assert.equal(sniffImage(bytes(0x47, 0x49, 0x46, 0x38)), null);
  assert.equal(sniffImage(bytes()), null);
});

test("저장 경로는 서버가 자리 id 와 시각으로 만든다", () => {
  assert.deepEqual(uploadPath("home.hero", 1733300000000, "jpg"), {
    repoPath: "public/photos/uploads/home-hero-1733300000000.jpg",
    src: "/photos/uploads/home-hero-1733300000000.jpg",
  });
  // 경로를 벗어나는 글자는 남지 않는다
  assert.equal(uploadPath("../../etc/passwd", 1, "png").repoPath, "public/photos/uploads/etc-passwd-1.png");
  assert.equal(isOwnUpload("home.hero", "/photos/uploads/home-hero-1733300000000.jpg"), true);
  assert.equal(isOwnUpload("home.hero", "/photos/uploads/about-director-1733300000000.jpg"), false);
  assert.equal(isOwnUpload("home.hero", "/photos/uploads/home-hero-1733300000000.jpg/../x"), false);
});

const doc = () => ({
  slots: [
    { id: "home.hero", title: "홈 첫 화면", group: "홈", page: "/", src: "/a.jpg", alt: "접수대" },
    { id: "home.life", title: "라이프 카드", group: "홈", page: "/", src: "", alt: "", optional: true },
  ],
  lists: [{ id: "home.space", title: "공간", group: "홈", page: "/", items: [{ src: "/1.jpg", alt: "하나" }, { src: "/2.jpg", alt: "둘" }] }],
});

test("자리 사진 · 설명 바꾸기", () => {
  const r = applyPhotoOp(doc(), { op: "slot", id: "home.hero", alt: " 새 설명 ", src: "/new.jpg" });
  assert.equal(r.ok, true);
  assert.deepEqual(r.doc.slots[0], { id: "home.hero", title: "홈 첫 화면", group: "홈", page: "/", src: "/new.jpg", alt: "새 설명" });
  // 설명만 바꾸면 사진은 그대로
  const a = applyPhotoOp(doc(), { op: "slot", id: "home.hero", alt: "설명만" });
  assert.equal(a.doc.slots[0].src, "/a.jpg");
});

test("사진이 있으면 설명은 필수", () => {
  const r = applyPhotoOp(doc(), { op: "slot", id: "home.hero", alt: "  " });
  assert.deepEqual(r, { ok: false, message: ALT_REQUIRED });
  const add = applyPhotoOp(doc(), { op: "add", list: "home.space", alt: "", src: "/3.jpg" });
  assert.equal(add.ok, false);
});

test("빼기는 선택 자리만", () => {
  assert.equal(applyPhotoOp(doc(), { op: "clear", id: "home.hero" }).ok, false);
  const filled = applyPhotoOp(doc(), { op: "slot", id: "home.life", alt: "라이프", src: "/l.jpg" });
  const cleared = applyPhotoOp(filled.doc, { op: "clear", id: "home.life" });
  assert.equal(cleared.doc.slots[1].src, "");
});

test("넘겨 보기 추가 · 순서 · 삭제", () => {
  let d = applyPhotoOp(doc(), { op: "add", list: "home.space", alt: "셋", src: "/3.jpg" }).doc;
  assert.deepEqual(d.lists[0].items.map((x) => x.src), ["/1.jpg", "/2.jpg", "/3.jpg"]);
  d = applyPhotoOp(d, { op: "move", list: "home.space", index: 2, dir: -1 }).doc;
  assert.deepEqual(d.lists[0].items.map((x) => x.src), ["/1.jpg", "/3.jpg", "/2.jpg"]);
  d = applyPhotoOp(d, { op: "remove", list: "home.space", index: 0 }).doc;
  assert.deepEqual(d.lists[0].items.map((x) => x.src), ["/3.jpg", "/2.jpg"]);
  // 범위 밖 · 마지막 한 장 삭제는 거절
  assert.equal(applyPhotoOp(d, { op: "remove", list: "home.space", index: 9 }).ok, false);
  const one = { ...d, lists: [{ ...d.lists[0], items: [d.lists[0].items[0]] }] };
  assert.equal(applyPhotoOp(one, { op: "remove", list: "home.space", index: 0 }).ok, false);
});

test("photos.json — 화면이 찾는 자리가 다 있고, 사진 파일이 public 에 있다", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const root = new URL("../", import.meta.url);
  const photos = JSON.parse(readFileSync(new URL("content/data/photos.json", root), "utf-8"));
  const ids = new Set(photos.slots.map((s) => s.id));
  for (const id of [
    "home.hero",
    "home.shortcut.functional",
    "home.shortcut.checkup",
    "home.shortcut.special",
    "home.shortcut.life",
    "home.doctor.kim-kyungchul",
    "home.doctor.yoo-eunhye",
    "about.director",
    "doctors.kim-kyungchul",
    "doctors.yoo-eunhye",
    "special.hbot",
    "special.tms",
    "special.pbm",
    "special.fmt",
  ])
    assert.ok(ids.has(id), `자리 없음: ${id}`);
  assert.ok(photos.lists.some((l) => l.id === "home.space"));
  const all = [...photos.slots, ...photos.lists.flatMap((l) => l.items)];
  for (const p of all) {
    if (!p.src) continue;
    assert.ok(existsSync(new URL(`public${p.src}`, root)), `파일 없음: ${p.src}`);
    assert.ok(p.alt.trim(), `설명 없음: ${p.src}`);
  }
});

test("원본 문서는 바뀌지 않는다", () => {
  const d = doc();
  applyPhotoOp(d, { op: "slot", id: "home.hero", alt: "x", src: "/x.jpg" });
  assert.equal(d.slots[0].src, "/a.jpg");
});

test("첫 화면 자르기 위치는 사진 주소를 따라간다 — 관리자가 목록을 고쳐도 깨지지 않는다", () => {
  const photos = JSON.parse(readFileSync(new URL("../content/data/photos.json", import.meta.url), "utf8"));
  const first = photos.slots.find((s) => s.id === "home.hero");
  const more = () => photos.lists.find((l) => l.id === "home.hero.more").items;
  // 지금 원장: 넉 장 모두 자르기 위치가 있고, photos.json 항목에는 src · alt 말고 다른 칸이 없다
  assert.deepEqual(heroSlides(first, more()).map((s) => s.pos), ["62% 50%", "42% 50%", "38% 50%", "34% 50%"]);
  for (const it of more()) assert.deepEqual(Object.keys(it).sort(), ["alt", "src"]);
  for (const src of Object.keys(HERO_POS)) assert.ok([first.src, ...more().map((m) => m.src)].includes(src), src);

  // 순서 바꾸기 — 위치가 사진과 같이 움직인다
  let r = applyPhotoOp(photos, { op: "move", list: "home.hero.more", index: 0, dir: 1 });
  assert.equal(r.ok, true);
  const moved = r.doc.lists.find((l) => l.id === "home.hero.more").items;
  assert.deepEqual(heroSlides(first, moved).map((s) => s.pos), ["62% 50%", "38% 50%", "42% 50%", "34% 50%"]);

  // 사진 바꾸기(모르는 주소) — 그 장만 가운데 자르기, 나머지는 그대로
  r = applyPhotoOp(photos, { op: "item", list: "home.hero.more", index: 1, alt: "새 사진", src: "/photos/uploads/home-hero-more-1733300000000.jpg" });
  assert.equal(r.ok, true);
  const swapped = heroSlides(first, r.doc.lists.find((l) => l.id === "home.hero.more").items);
  assert.deepEqual(swapped.map((s) => s.pos), ["62% 50%", "42% 50%", undefined, "34% 50%"]);

  // 설명만 고치기 — 주소가 같으니 위치 유지. 추가 · 삭제도 깨지지 않는다
  r = applyPhotoOp(photos, { op: "item", list: "home.hero.more", index: 0, alt: "설명만 고침" });
  assert.equal(heroSlides(first, r.doc.lists.find((l) => l.id === "home.hero.more").items)[1].pos, "42% 50%");
  r = applyPhotoOp(photos, { op: "add", list: "home.hero.more", alt: "새로 더한 사진", src: "/photos/uploads/home-hero-more-1733300000001.jpg" });
  assert.equal(heroSlides(first, r.doc.lists.find((l) => l.id === "home.hero.more").items).length, 5);
  r = applyPhotoOp(photos, { op: "remove", list: "home.hero.more", index: 0 });
  assert.deepEqual(heroSlides(first, r.doc.lists.find((l) => l.id === "home.hero.more").items).map((s) => s.pos), ["62% 50%", "38% 50%", "34% 50%"]);
  // 빈 사진은 줄에서 빠진다
  assert.equal(heroSlides({ src: "", alt: "" }, []).length, 0);
});
