import type { Metadata } from "next";
import AdminHead, { AdminNote } from "@/components/admin/AdminHead";
import PreviewDock from "@/components/admin/PreviewDock";
import { previewPages } from "@/lib/admin/preview";
import PhotoAdmin from "@/components/admin/PhotoAdmin";
import { PHOTOS_DOC, readDoc, storageMode } from "@/lib/admin/docs";
import type { PhotosDoc } from "@/lib/admin/photo-logic";

export const metadata: Metadata = { title: "사진 바꾸기" };

/*
 * 사진 바꾸기 — 2026-12-04 작업 F (요청서 2-7). 로그인 확인은 (panel) 레이아웃의 Gate 와 서버 액션(savePhoto)이 한다.
 * 저장 전에는 사이트가 바뀌지 않는다. 이전 사진 파일은 지우지 않는다(되돌리기 대비).
 */
export default async function PhotosPage() {
  const loaded = await readDoc(PHOTOS_DOC);
  const doc = JSON.parse(loaded.text) as PhotosDoc;
  const mode = storageMode();

  return (
    <div className="flex flex-col gap-6">
      <AdminHead group="사진" title="사진 바꾸기" />
      <AdminNote>
        <ul className="flex flex-col gap-1">
          <li>· [사진 바꾸기]로 고르면 미리보기가 바로 보입니다. [저장]을 눌러야 사이트에 올라갑니다.</li>
          <li>· 큰 사진은 올리기 전에 브라우저에서 긴 변 2400px · 4MB 이하로 줄입니다. jpg · png · webp, 원본 20MB까지 받습니다.</li>
          <li>· 사진 설명(alt)은 꼭 적어 주세요. 화면을 못 보는 분과 검색에 쓰입니다.</li>
          <li>
            ·{" "}
            {mode === "github"
              ? "저장하면 깃허브에 커밋되고 1~2분 뒤 사이트에 반영됩니다."
              : "개발 모드: 저장하면 로컬 파일(public/photos/uploads, content/data/photos.json)에 바로 씁니다."}{" "}
            바꾸기 전 사진 파일은 지우지 않고 남겨 둡니다.
          </li>
          <li>· 저서 표지와 웰케어TV 썸네일은 여기서 바꾸지 않습니다.</li>
        </ul>
      </AdminNote>
      <PhotoAdmin initialDoc={doc} initialSha={loaded.sha} />
      <PreviewDock pages={previewPages("photos")} mode={mode} />
    </div>
  );
}
