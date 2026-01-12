import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

import { fetchReverseGeocode } from "@/entities/place/api/geocode";
import { parsePlaceId } from "@/entities/place/model/placeId";
import { geocodeQueryKeys } from "@/entities/place/model/queryKeys";
import { fetchCurrentWeather, fetchHourlyForecast } from "@/entities/weather/api/weather";
import { weatherQueryKeys } from "@/entities/weather/model/queryKeys";
import { useEditFavoriteAlias } from "@/features/edit-favorite-alias/model/useEditFavoriteAlias";
import { useToggleFavorite } from "@/features/toggle-favorite/model/useToggleFavorite";
import { formatHour } from "@/shared/lib/format/formatTime";
import { EmptyState } from "@/shared/ui/empty-state/EmptyState";
import { HourlyForecast } from "@/widgets/hourly-forecast/HourlyForecast";
import { WeatherSummary } from "@/widgets/weather-summary/WeatherSummary";

export function PlaceDetailPage() {
  const { placeId } = useParams();
  const [editing, setEditing] = useState(false);
  const [draftAlias, setDraftAlias] = useState("");
  const { toggleFavorite, isFavorite } = useToggleFavorite();
  const { updateAlias } = useEditFavoriteAlias();

  const coords = useMemo(
    () => (placeId ? parsePlaceId(placeId) : null),
    [placeId],
  );

  const reverseQuery = useQuery({
    queryKey: coords
      ? geocodeQueryKeys.reverse({ lat: coords.lat, lon: coords.lon })
      : geocodeQueryKeys.all,
    queryFn: () => fetchReverseGeocode(coords!.lat, coords!.lon),
    enabled: Boolean(coords),
    staleTime: 5 * 60 * 1000,
  });

  const currentQuery = useQuery({
    queryKey: coords
      ? weatherQueryKeys.current({ lat: coords.lat, lon: coords.lon })
      : weatherQueryKeys.all,
    queryFn: () => fetchCurrentWeather(coords!.lat, coords!.lon),
    enabled: Boolean(coords),
    staleTime: 5 * 60 * 1000,
  });

  const hourlyQuery = useQuery({
    queryKey: coords
      ? weatherQueryKeys.onecall({ lat: coords.lat, lon: coords.lon })
      : weatherQueryKeys.all,
    queryFn: () => fetchHourlyForecast(coords!.lat, coords!.lon),
    enabled: Boolean(coords),
    staleTime: 5 * 60 * 1000,
  });

  const hourlyItems = useMemo(() => {
    if (!hourlyQuery.data?.list) return [];
    return hourlyQuery.data.list.slice(0, 8).map((item) => ({
      timeLabel: formatHour(item.dt),
      temp: item.main.temp,
      description: item.weather[0]?.description,
    }));
  }, [hourlyQuery.data]);

  if (!coords) {
    return (
      <div className="min-h-dvh bg-slate-950 text-slate-100">
        <main className="mx-auto w-full max-w-3xl px-6 py-12">
          <EmptyState message="잘못된 장소 정보입니다." />
        </main>
      </div>
    );
  }

  const locationName = reverseQuery.data?.[0]?.name ?? placeId ?? "선택된 장소";
  const favoriteId = placeId ?? "";
  const isSelectedFavorite = isFavorite(favoriteId);

  const handleToggleFavorite = () => {
    toggleFavorite({
      name: locationName,
      lat: coords.lat,
      lon: coords.lon,
    });
  };

  const handleSaveAlias = () => {
    updateAlias(favoriteId, draftAlias);
    setEditing(false);
    setDraftAlias("");
  };

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <p className="text-sm text-slate-400">상세 보기</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold">{locationName}</h1>
          <button
            className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200"
            onClick={handleToggleFavorite}
          >
            {isSelectedFavorite ? "즐겨찾기 삭제" : "즐겨찾기 추가"}
          </button>
        </div>
        {isSelectedFavorite ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {editing ? (
              <>
                <input
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100"
                  value={draftAlias}
                  onChange={(event) => setDraftAlias(event.target.value)}
                  placeholder="별칭 입력"
                />
                <button className="text-emerald-300" onClick={handleSaveAlias}>
                  저장
                </button>
                <button className="text-slate-400" onClick={() => setEditing(false)}>
                  취소
                </button>
              </>
            ) : (
              <button className="text-slate-300" onClick={() => setEditing(true)}>
                별칭 편집
              </button>
            )}
          </div>
        ) : null}
      </header>

      <main className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-8">
        <WeatherSummary
          locationName={locationName}
          temperature={currentQuery.data?.main?.temp}
          min={currentQuery.data?.main?.temp_min}
          max={currentQuery.data?.main?.temp_max}
          description={currentQuery.data?.weather?.[0]?.description}
          isLoading={currentQuery.isLoading}
          isError={currentQuery.isError}
          onRetry={() => currentQuery.refetch()}
          isEmpty={!currentQuery.data?.main}
        />

        <HourlyForecast
          items={hourlyItems}
          isLoading={hourlyQuery.isLoading}
          isError={hourlyQuery.isError}
          onRetry={() => hourlyQuery.refetch()}
          isEmpty={!hourlyQuery.data?.list?.length}
        />
      </main>
    </div>
  );
}
