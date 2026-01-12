import { useEffect, useRef, useState } from "react";

import type { DistrictSearchResult } from "@/entities/place/lib/koreaDistricts";
import { usePlaceSearch } from "@/features/search-place/model/usePlaceSearch";

type PlaceSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSelect: (result: DistrictSearchResult) => void;
  isLoading?: boolean;
};

export function PlaceSearch({
  query,
  onQueryChange,
  onSelect,
  isLoading,
}: PlaceSearchProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dismissedQuery, setDismissedQuery] = useState<string | null>(null);
  const {
    results,
    activeIndex,
    setActiveIndex,
    handleKeyDown,
    selectResult,
    isOpen,
  } = usePlaceSearch({
    query,
    onSelect,
  });
  const showEmpty =
    Boolean(query.trim()) &&
    !isLoading &&
    results.length === 0 &&
    dismissedQuery !== query;

  const handleQueryChange = (value: string) => {
    setDismissedQuery(null);
    onQueryChange(value);
  };

  useEffect(() => {
    if (!isOpen && !showEmpty) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current) return;
      if (containerRef.current.contains(event.target as Node)) return;
      setActiveIndex(-1);
      setDismissedQuery(query);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, query, setActiveIndex, showEmpty]);

  return (
    <div
      ref={containerRef}
      className="relative z-20 rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
    >
      <h2 className="text-sm text-slate-400">장소 검색</h2>
      <div className="mt-4 grid gap-3">
        <div className="relative">
          <input
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-slate-500"
            placeholder="예: 서울특별시, 종로구, 청운동"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            onKeyDown={handleKeyDown}
          />
          {isLoading ? (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              조회 중...
            </span>
          ) : null}
        </div>
        {isOpen ? (
          <div className="absolute left-6 right-6 top-[90%] rounded-2xl border border-slate-800 bg-slate-950/95 p-2 shadow-xl backdrop-blur">
            <ul className="grid max-h-72 gap-2 overflow-auto text-sm text-slate-300">
              {results.map((result, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={result.displayName}>
                    <button
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left ${
                        isActive
                          ? "bg-slate-700/70 text-white"
                          : "bg-slate-800/60 text-slate-200"
                      }`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectResult(index)}
                    >
                      <span>{result.displayName}</span>
                      <span className="text-xs text-slate-400">
                        {result.depth === 1
                          ? "시/도"
                          : result.depth === 2
                          ? "구/군"
                          : "읍/면/동"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : showEmpty ? (
          <div className="absolute left-6 right-6 top-[90%] rounded-2xl border border-slate-800 bg-slate-950/95 p-4 text-sm text-slate-400 shadow-xl backdrop-blur">
            검색 결과가 없습니다.
          </div>
        ) : null}
      </div>
    </div>
  );
}
