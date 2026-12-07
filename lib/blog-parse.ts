/**
 * 네이버 블로그(wellcareclinic) RSS → 글 목록. 순수 함수만 둔다(시험이 node --test 로 직접 불러온다 — "server-only" · '@/…' 별칭 금지).
 * 2026-12-06 대표 "블로그 바로가기 파트에 칼럼이라 해서 블로그 글 3개 정도" → 대표 사진(thumb)을 함께 읽는다.
 */

export type BlogPost = { title: string; href: string; date: string; category?: string; thumb?: string };

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'" };
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|apos|#39);/g, (m) => ENTITIES[m] ?? m).trim();

function tag(xml: string, name: string): string | undefined {
  const m = xml.match(new RegExp(`<${name}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`));
  return m ? decode(m[1]) : undefined;
}

/** 본문 첫 사진 — 네이버 썸네일 서버(blogthumb.pstatic.net)만. 다른 사이트에서 부를 때는 출처를 보내지 않아야 열린다(referrerPolicy no-referrer) */
function firstThumb(desc: string | undefined): string | undefined {
  if (!desc) return undefined;
  const m = desc.match(/<img[^>]*\ssrc=["']([^"']+)["']/i);
  if (!m) return undefined;
  const src = decode(m[1]);
  return /^https:\/\/blogthumb\.pstatic\.net\//.test(src) ? src : undefined;
}

const DATE = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });

/**
 * RSS 본문 → 글 목록(최신순 그대로).
 * exclude: 빼는 분류(예: 클래스 안내 '웰케어 라이프', 병원 공지 '웰케어 소식'). 뺀 뒤 limit 개가 안 되면 뺐던 글로 채우지 않는다 — 채우기는 부르는 쪽이 정한다.
 */
export function parseBlogRss(xml: string, limit = 4, exclude: string[] = []): BlogPost[] {
  const posts: BlogPost[] = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = tag(m[1], "title");
    const link = tag(m[1], "link");
    if (!title || !link) continue;
    const category = tag(m[1], "category");
    if (category && exclude.includes(category)) continue;
    const pub = tag(m[1], "pubDate");
    const d = pub ? new Date(pub) : null;
    const date = d && !Number.isNaN(d.getTime()) ? DATE.format(d).replace(/\.\s?/g, ".").replace(/\.$/, "") : "";
    const descRaw = m[1].match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/)?.[1];
    posts.push({ title, href: link.replace(/\?.*$/, ""), date, category, thumb: firstThumb(descRaw && decode(descRaw)) });
    if (posts.length >= limit) break;
  }
  return posts;
}

/**
 * 홈 칼럼 고르기 — 사진이 있는 글을 먼저 limit 개(최신순), 모자라면 사진 없는 글로 채운다. 결과는 다시 최신순(입력 순서).
 * 2026-12-06: 사진 없는 글(영상만 있는 글 등)이 끼면 카드 한 칸이 빈 면이 되어, 사진 있는 정보 글을 앞세운다.
 */
export function pickColumns(posts: BlogPost[], limit = 3): BlogPost[] {
  const withThumb = posts.filter((p) => p.thumb).slice(0, limit);
  const fill = posts.filter((p) => !p.thumb).slice(0, Math.max(0, limit - withThumb.length));
  const chosen = new Set([...withThumb, ...fill]);
  return posts.filter((p) => chosen.has(p));
}