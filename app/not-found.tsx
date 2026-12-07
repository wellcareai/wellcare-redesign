import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-start gap-6 py-section">
      <p className="eyebrow">404</p>
      <h1 className="text-h1 text-primary">찾으시는 쪽이 없습니다.</h1>
      <p className="text-body-16 text-secondary">주소가 바뀌었거나 삭제된 쪽입니다. 홈에서 다시 찾아 주세요.</p>
      <Btn href="/">홈으로</Btn>
    </section>
  );
}
