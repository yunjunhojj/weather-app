import { useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";

import { fetchCurrentWeather } from "@/entities/weather/api/weather";
import { weatherQueryKeys } from "@/entities/weather/model/queryKeys";
import { useEditFavoriteAlias } from "@/features/edit-favorite-alias/model/useEditFavoriteAlias";
import { useToggleFavorite } from "@/features/toggle-favorite/model/useToggleFavorite";
import { EmptyState } from "@/shared/ui/empty-state/EmptyState";
import { Skeleton } from "@/shared/ui/skeleton/Skeleton";

type FavoritesBoardProps = {
  onSelectPlace: (placeId: string) => void;
  limitMessage?: string | null;
};

export function FavoritesBoard({
  onSelectPlace,
  limitMessage,
}: FavoritesBoardProps) {
  const { favorites, toggleFavorite } = useToggleFavorite();
  const { updateAlias } = useEditFavoriteAlias();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftAlias, setDraftAlias] = useState("");

  const queries = useQueries({
    queries: favorites.map((favorite) => ({
      queryKey: weatherQueryKeys.current({
        lat: favorite.lat,
        lon: favorite.lon,
      }),
      queryFn: () => fetchCurrentWeather(favorite.lat, favorite.lon),
      staleTime: 5 * 60 * 1000,
    })),
  });

  const weatherById = useMemo(() => {
    const map = new Map<string, (typeof queries)[number]>();
    favorites.forEach((favorite, index) => {
      map.set(favorite.id, queries[index]);
    });
    return map;
  }, [favorites, queries]);

  const startEdit = (id: string, alias?: string) => {
    setEditingId(id);
    setDraftAlias(alias ?? "");
  };

  const submitEdit = (id: string) => {
    updateAlias(id, draftAlias);
    setEditingId(null);
    setDraftAlias("");
  };

  if (favorites.length === 0) {
    return (
      <EmptyState message="즐겨찾기된 장소가 없습니다. 최대 6개까지 추가할 수 있어요." />
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm text-slate-400">즐겨찾기</h2>
        {limitMessage ? (
          <p className="text-xs text-rose-300">{limitMessage}</p>
        ) : null}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {favorites.map((favorite) => {
          const query = weatherById.get(favorite.id);
          const isEditing = editingId === favorite.id;
          const title = favorite.alias ?? favorite.name;
          const subtitle = favorite.alias ? favorite.name : undefined;

          return (
            <div
              key={favorite.id}
              className="flex flex-col justify-between rounded-xl bg-slate-800/60 p-3"
            >
              <button
                className="text-left"
                onClick={() => onSelectPlace(favorite.id)}
              >
                <p className="text-sm text-slate-100">{title}</p>
                {subtitle ? (
                  <p className="text-xs text-slate-400">{subtitle}</p>
                ) : null}
              </button>

              <div className="mt-3">
                {query?.isLoading ? (
                  <Skeleton className="h-4 w-20" />
                ) : query?.isError ? (
                  <button
                    className="text-xs text-rose-300"
                    onClick={() => query.refetch()}
                  >
                    다시 시도
                  </button>
                ) : query?.data?.main ? (
                  <p className="text-xs text-slate-300">
                    {query.data.main.temp.toFixed(0)}° /{" "}
                    {query.data.main.temp_min.toFixed(0)}° /{" "}
                    {query.data.main.temp_max.toFixed(0)}°
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">
                    해당 장소의 정보가 제공되지 않습니다.
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                {isEditing ? (
                  <div className="flex w-full items-center gap-2">
                    <input
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100"
                      value={draftAlias}
                      onChange={(event) => setDraftAlias(event.target.value)}
                      placeholder="별칭 입력"
                    />
                    <button
                      className="text-emerald-300"
                      onClick={() => submitEdit(favorite.id)}
                    >
                      저장
                    </button>
                    <button
                      className="text-slate-400"
                      onClick={() => setEditingId(null)}
                    >
                      취소
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      className="text-slate-300"
                      onClick={() => startEdit(favorite.id, favorite.alias)}
                    >
                      별칭
                    </button>
                    <button
                      className="text-rose-300"
                      onClick={() =>
                        toggleFavorite({
                          name: favorite.name,
                          lat: favorite.lat,
                          lon: favorite.lon,
                        })
                      }
                    >
                      삭제
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
