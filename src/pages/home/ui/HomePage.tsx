export function HomePage() {
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <p className="text-sm text-slate-400">현재 선택된 장소</p>
        <h1 className="text-2xl font-semibold">서울 중구</h1>
      </header>

      <main className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-8">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-sm text-slate-400">현재 요약</h2>
          <div className="mt-3 flex flex-wrap items-end gap-4">
            <p className="text-5xl font-semibold">21°</p>
            <p className="text-sm text-slate-400">최저 16° / 최고 24°</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-sm text-slate-400">시간대별</h2>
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

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-sm text-slate-400">장소 검색</h2>
          <div className="mt-4 grid gap-3">
            <input
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-slate-500"
              placeholder="예: 서울 중구"
            />
            <ul className="grid gap-2 text-sm text-slate-300">
              <li className="rounded-xl bg-slate-800/60 px-3 py-2">
                서울 중구
              </li>
              <li className="rounded-xl bg-slate-800/60 px-3 py-2">
                서울 종로구
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-slate-400">즐겨찾기</h2>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200">
              편집
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-800/60 p-3">
              <p className="text-sm">서울 중구</p>
              <p className="text-xs text-slate-400">20° / 24°</p>
            </div>
            <div className="rounded-xl bg-slate-800/60 p-3">
              <p className="text-sm">부산 해운대</p>
              <p className="text-xs text-slate-400">22° / 27°</p>
            </div>
            <div className="rounded-xl bg-slate-800/60 p-3">
              <p className="text-sm">제주 애월</p>
              <p className="text-xs text-slate-400">19° / 25°</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
