import type { KeyboardEvent } from "react";
import { useCallback, useMemo, useState } from "react";

import {
  type DistrictSearchResult,
  searchDistricts,
} from "@/entities/place/lib/koreaDistricts";
import { useDebouncedValue } from "@/shared/lib/debounce/useDebouncedValue";

type UsePlaceSearchOptions = {
  query: string;
  debounceMs?: number;
  limit?: number;
  onSelect?: (result: DistrictSearchResult) => void;
};

export function usePlaceSearch({
  query,
  debounceMs = 200,
  limit = 20,
  onSelect,
}: UsePlaceSearchOptions) {
  const debouncedQuery = useDebouncedValue(query, debounceMs);
  const results = useMemo(
    () => searchDistricts(debouncedQuery, limit),
    [debouncedQuery, limit]
  );
  const [selection, setSelection] = useState<{
    query: string;
    index: number;
  } | null>(null);

  const activeIndex = (() => {
    if (!results.length) return -1;
    if (selection?.query === query) {
      return Math.min(selection.index, results.length - 1);
    }
    return 0;
  })();

  const setActiveIndex = useCallback(
    (index: number) => {
      if (!results.length) {
        setSelection(null);
        return;
      }
      if (index < 0) {
        setSelection({ query, index: -1 });
        return;
      }
      const clampedIndex = Math.min(index, results.length - 1);
      setSelection({ query, index: clampedIndex });
    },
    [query, results.length]
  );

  const selectResult = useCallback(
    (index: number) => {
      const result = results[index];
      if (result && onSelect) {
        onSelect(result);
      }
    },
    [onSelect, results]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (!results.length) return;

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setActiveIndex((activeIndex + 1) % results.length);
          break;
        case "ArrowUp":
          event.preventDefault();
          setActiveIndex(
            activeIndex <= 0 ? results.length - 1 : activeIndex - 1
          );
          break;
        case "Enter":
          if (activeIndex >= 0) {
            event.preventDefault();
            selectResult(activeIndex);
          }
          break;
        case "Escape":
          setActiveIndex(-1);
          break;
        default:
          break;
      }
    },
    [activeIndex, results.length, selectResult, setActiveIndex]
  );

  return {
    results,
    activeIndex,
    setActiveIndex,
    handleKeyDown,
    selectResult,
    isOpen: Boolean(query.trim()) && results.length > 0 && activeIndex >= 0,
  };
}
