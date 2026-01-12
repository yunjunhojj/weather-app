import { useParams } from "react-router";

export function PlaceDetailPage() {
  const { placeId } = useParams();

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <p className="text-sm text-slate-400">상세 보기</p>
        <h1 className="text-2xl font-semibold">{placeId}</h1>
      </header>

      <main className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-8">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-slate-400">현재 요약</h2>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200">
              즐겨찾기 토글
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-end gap-4">
            <p className="text-5xl font-semibold">21°</p>
            <p className="text-sm text-slate-400">최저 16° / 최고 24°</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-slate-400">시간대별</h2>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200">
              별칭 편집
            </button>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300 sm:grid-cols-4">
            <li className="rounded-xl bg-slate-800/60 px-3 py-2">
              09:00 · 18°
            </li>
            <li className="rounded-xl bg-slate-800/60 px-3 py-2">
              12:00 · 21°
            </li>
            <li className="rounded-xl bg-slate-800/60 px-3 py-2">
              15:00 · 23°
            </li>
            <li className="rounded-xl bg-slate-800/60 px-3 py-2">
              18:00 · 20°
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
