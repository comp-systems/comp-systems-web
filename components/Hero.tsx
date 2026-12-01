import { text } from "./typography";

// 初回表示ではMISSIONのみが画面に入るようにする（本文はスクロール後のStatementへ）。
// 固定はせず、ページと一緒にスクロールする。
// 高さは 100vh + パネルのかぶせ量(2.5rem)。初回表示に白が出ないようにするため。
// 文言の正本：.company/00_会社情報/01_MVV.md
export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh+2.5rem)] flex items-center justify-center overflow-hidden bg-[color:var(--surface)] px-6 text-center">
      <h1 className={`${text.h1} relative z-10 max-w-5xl`}>
        テクノロジーで余白を生み、
        <br className="hidden sm:block" />
        創造力を最大化する。
      </h1>
    </section>
  );
}
