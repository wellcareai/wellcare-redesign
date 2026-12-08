import "server-only";
import fs from "node:fs";
import path from "node:path";
import programs from "@/content/data/programs.json";

/**
 * admin 이 고칠 수 있는 문서 목록과 읽기·쓰기.
 *
 * 저장은 깃허브에 바로 커밋한다 (GITHUB_TOKEN). Vercel 이 그 커밋을 받아 1~2분 안에 다시 배포한다.
 * 토큰이 없으면(개발 중) 저장소 파일에 직접 쓴다.
 */

export type DocMeta = { id: string; path: string; title: string; group: string; note?: string };

const GROUPS = {
  photos: "사진",
  clinic: "병원 정보",
  programs: "프로그램 목록",
  functional: "진료 분야 원고",
  special: "특수 프로그램 원고",
  tests: "검사",
  doctors: "의료진",
  videos: "웰케어TV",
  books: "저서",
  prices: "비용",
} as const;

export const DOCS: DocMeta[] = [
  {
    id: "photos",
    path: "content/data/photos.json",
    title: "사진 자리 (원본 JSON)",
    group: GROUPS.photos,
    note: "사진은 '사진 바꾸기' 화면(/admin/photos)에서 고르는 것이 편합니다. 여기서는 경로와 설명 글만 직접 고칠 수 있습니다. src 를 비우면 선택 자리는 단색 면으로 보입니다.",
  },
  {
    id: "clinic",
    path: "content/data/clinic.json",
    title: "병원 기본정보 · 홈 소식",
    group: GROUPS.clinic,
    note: "상호 · 전화 · 주소 · 진료시간 · 소셜 링크와 홈 '소식' 카드(notices: 분류 · 제목 · 누르면 갈 주소, 주소를 비우면 카카오톡 상담).",
  },
  { id: "programs", path: "content/data/programs.json", title: "프로그램 이름 · 요약 · 특수 프로그램 비용", group: GROUPS.programs, note: "메뉴와 목록 카드에 보이는 이름, 한 줄 요약, 사진. 특수 프로그램 비용(cost)은 값을 넣을 때만 보입니다. slug 와 href 는 주소라 바꾸지 않습니다." },
  // 2026-12-04: 진료 분야는 새 원고(content/care) — 옛 content/functional 원고는 화면에 쓰지 않는다
  ...programs.functional.map((p) => ({
    id: `care/${p.slug}`,
    path: `content/care/${p.slug}.json`,
    title: p.name,
    group: GROUPS.functional,
    note: "한 줄이 화면의 한 줄입니다. 검사 표의 test 는 '검사 항목' 문서의 slug 입니다. 비용은 값을 넣을 때만 보입니다.",
  })),
  ...programs.special.map((p) => ({ id: `programs/${p.slug}`, path: `content/programs/${p.slug}.json`, title: p.name, group: GROUPS.special })),
  {
    id: "test-items",
    path: "content/data/test-items.json",
    title: "검사 항목 (진료 분야 검사 표)",
    group: GROUPS.tests,
    note: "진료 분야 쪽 검사 표에서 이름을 누르면 펼쳐지는 내용. 검사 방법 · 준비 사항 · 결과 안내 · 비용(구분: 급여 · 비급여 · 외국인)은 비워 두면 화면에 나오지 않습니다. 새 검사는 맨 아래 '원본 JSON 으로 고치기'에서 slug 를 넣어 추가합니다.",
  },
  {
    id: "checkups",
    path: "content/data/checkups.json",
    title: "웰케어 검진 프로그램",
    group: GROUPS.tests,
    note: "성인 · 어린이 · 맞춤 검진. 성인 base 는 '스탠다드 전체' 같은 앞 단계 한 줄, tests 는 그 단계에서 더하는 검사. 어린이 혈액검사 표의 plus · growth 는 ○ 여부. 비용은 값을 넣을 때만 보입니다.",
  },
  {
    id: "articles",
    path: "content/data/articles.json",
    title: "소식 · 칼럼 글",
    group: GROUPS.clinic,
    note: "글이 하나라도 있으면 /news 와 글 쪽이 열립니다. slug 는 영문 주소(예: sleep-and-cortisol), category 는 증상 · 검사 · 용어 · 생활 중 하나, date 는 2026-12-04 형식, youtube 는 원장님 영상 id 나 주소(비우면 채널 링크). 메뉴에 넣는 것은 따로 요청해 주세요.",
  },
  {
    id: "non-covered",
    path: "content/data/non-covered.json",
    title: "비급여 진료비용 고지",
    group: GROUPS.prices,
    note: "바닥글 '비급여고지' 쪽의 표. 금액은 원 단위 숫자만(쉼표 없이). 최소와 최대가 같으면 한 금액, 다르면 '최소 ~ 최대'로 보입니다. 표를 고치면 고지 기준일도 함께 바꿔 주세요.",
  },
  { id: "tests", path: "content/data/tests.json", title: "기능의학 검사 전체 (옛 쪽 · 화면에 안 씀)", group: GROUPS.tests, note: "옛 /functional/tests 쪽 원고. 지금은 진료 분야로 이동해 화면에 쓰이지 않습니다." },
  { id: "doctors", path: "content/data/doctors.json", title: "의료진", group: GROUPS.doctors, note: "학력·경력·진료표. week 의 평일은 종일/오전/오후/휴진, sat 은 토요 진료 주차입니다." },
  { id: "videos", path: "content/data/videos.json", title: "웰케어TV 영상", group: GROUPS.videos, note: "유튜브 id 와 제목. 썸네일은 public/videos/<id>.jpg 에 따로 넣어야 합니다." },
  { id: "books", path: "content/data/books.json", title: "저서", group: GROUPS.books, note: "표지는 public/photos/books/ 에 따로 넣어야 합니다." },
];

export const DOC_GROUPS: string[] = Object.values(GROUPS);

export const PHOTOS_DOC = DOCS.find((d) => d.id === "photos")!;

export function findDoc(id: string): DocMeta | undefined {
  return DOCS.find((d) => d.id === id);
}

/* ───────── 저장소 ───────── */

// 12-08: v2(이 저장소)가 기본. v1(wellcareclinic-website)에 잘못 저장되지 않게
const REPO = process.env.GITHUB_REPO ?? "wellcareai/wellcare-redesign";
const BRANCH = process.env.GITHUB_BRANCH ?? "main";

function ghToken(): string | undefined {
  return process.env.GITHUB_TOKEN || undefined;
}

export function storageMode(): "github" | "local" {
  return ghToken() ? "github" : "local";
}

type GhFile = { content: string; sha: string; encoding: string };

async function gh(pathname: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${pathname}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${ghToken()}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  return res;
}

export type Loaded = { text: string; sha?: string; mode: "github" | "local" };

/** 지금 저장소에 있는 원문 (깃허브 main 기준, 토큰이 없으면 로컬 파일) */
export async function readDoc(meta: DocMeta): Promise<Loaded> {
  if (storageMode() === "github") {
    const res = await gh(`${meta.path}?ref=${BRANCH}`);
    if (!res.ok) throw new Error(`깃허브에서 읽지 못했습니다 (${res.status}): ${meta.path}`);
    const file = (await res.json()) as GhFile;
    const text = Buffer.from(file.content.replace(/\n/g, ""), "base64").toString("utf-8");
    return { text, sha: file.sha, mode: "github" };
  }
  const text = fs.readFileSync(path.join(process.cwd(), meta.path), "utf-8");
  return { text, mode: "local" };
}

/**
 * 이미지 같은 파일 하나를 새로 쓴다 — 깃허브 커밋(새 파일이라 sha 없음) 또는 로컬 public/ 에 쓰기 (2026-12-04 작업 F).
 * repoPath 는 서버가 만든 `public/photos/uploads/…` 만 받는다. 이미 있는 파일은 덮어쓰지 않는다.
 */
export async function writeNewFile(repoPath: string, bytes: Uint8Array, message: string): Promise<{ mode: "github" | "local"; commit?: string }> {
  if (!/^public\/photos\/uploads\/[a-z0-9-]+\.(jpg|png|webp)$/.test(repoPath)) throw new Error("올릴 파일 경로가 올바르지 않습니다.");
  if (storageMode() === "github") {
    const res = await gh(repoPath, {
      method: "PUT",
      body: JSON.stringify({
        message,
        content: Buffer.from(bytes).toString("base64"),
        branch: BRANCH,
        committer: { name: "웰케어 admin", email: "admin@wellcareclinic.co.kr" },
      }),
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 200);
      throw new Error(`사진 파일을 깃허브에 올리지 못했습니다 (${res.status}). ${detail}`);
    }
    const body = (await res.json()) as { commit?: { sha?: string } };
    return { mode: "github", commit: body.commit?.sha?.slice(0, 7) };
  }
  const abs = path.join(process.cwd(), ...repoPath.split("/"));
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, bytes, { flag: "wx" });
  return { mode: "local" };
}

/** 저장 — 깃허브 커밋 또는 로컬 파일 쓰기. 깃허브 모드는 새 파일 sha 를 돌려준다(이어서 저장할 때 충돌 검사에 쓴다) */
export async function writeDoc(meta: DocMeta, text: string, message: string, sha?: string): Promise<{ mode: "github" | "local"; commit?: string; sha?: string }> {
  if (storageMode() === "github") {
    const res = await gh(meta.path, {
      method: "PUT",
      body: JSON.stringify({
        message,
        content: Buffer.from(text, "utf-8").toString("base64"),
        sha,
        branch: BRANCH,
        committer: { name: "웰케어 admin", email: "admin@wellcareclinic.co.kr" },
      }),
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 300);
      throw new Error(`깃허브에 저장하지 못했습니다 (${res.status}). ${res.status === 409 ? "다른 사람이 먼저 저장했습니다. 새로고침 뒤 다시 고쳐 주세요." : detail}`);
    }
    const body = (await res.json()) as { commit?: { sha?: string }; content?: { sha?: string } };
    return { mode: "github", commit: body.commit?.sha?.slice(0, 7), sha: body.content?.sha };
  }
  fs.writeFileSync(path.join(process.cwd(), meta.path), text, "utf-8");
  return { mode: "local" };
}
