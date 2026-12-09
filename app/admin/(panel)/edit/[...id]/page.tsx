import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdminHead, { AdminNote } from "@/components/admin/AdminHead";
import PreviewDock from "@/components/admin/PreviewDock";
import { previewPages } from "@/lib/admin/preview";
import JsonEditor from "@/components/admin/JsonEditor";
import { saveDoc } from "@/lib/admin/actions";
import { DOCS, findDoc, readDoc } from "@/lib/admin/docs";

type Props = { params: Promise<{ id: string[] }> };

export function generateStaticParams() {
  return DOCS.map((d) => ({ id: d.id.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: findDoc(id.join("/"))?.title ?? "편집" };
}

export default async function EditDoc({ params }: Props) {
  const { id } = await params;
  const meta = findDoc(id.join("/"));
  if (!meta) notFound();
  const loaded = await readDoc(meta);

  return (
    <div className="flex flex-col gap-4">
      <AdminHead
        group={meta.group}
        title={meta.title}
        desc={
          <>
            <span className="text-tertiary">{meta.path}</span>
            {meta.note && ` · ${meta.note}`}
          </>
        }
        actions={
          <Link href="/" className="btn" target="_blank">
            사이트 보기
          </Link>
        }
      />
      <AdminNote>문장은 병원이 쓴 그대로 두는 것이 원칙입니다. 최상급·효과 보장 표현(국내 최고, 완치 등)은 의료법 제56조에 걸리니 피해 주세요.</AdminNote>
      <JsonEditor id={meta.id} initialText={loaded.text} sha={loaded.sha} save={saveDoc} />
      <PreviewDock pages={previewPages(meta.id)} mode={loaded.mode} />
    </div>
  );
}
