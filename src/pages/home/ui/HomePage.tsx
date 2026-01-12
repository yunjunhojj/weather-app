import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { fetchForwardGeocode, fetchReverseGeocode } from "@/entities/place/api/geocode";
import { buildPlaceId } from "@/entities/place/model/placeId";
import { geocodeQueryKeys } from "@/entities/place/model/queryKeys";
import { fetchCurrentWeather, fetchHourlyForecast } from "@/entities/weather/api/weather";
import { weatherQueryKeys } from "@/entities/weather/model/queryKeys";
import { useDetectLocation } from "@/features/detect-location/model/useDetectLocation";
import { useToggleFavorite } from "@/features/toggle-favorite/model/useToggleFavorite";
import { formatHour } from "@/shared/lib/format/formatTime";
import { EmptyState } from "@/shared/ui/empty-state/EmptyState";
import { FavoritesBoard } from "@/widgets/favorites-board/FavoritesBoard";
import { HourlyForecast } from "@/widgets/hourly-forecast/HourlyForecast";
import { PlaceSearch } from "@/widgets/place-search/PlaceSearch";
import { WeatherSummary } from "@/widgets/weather-summary/WeatherSummary";

type PlaceSelection = {
  id: string;
  name: string;
  lat: number;
  lon: number;
};

export function HomePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { coords, error: locationError, isLoading: isDetecting } = useDetectLocation();
  const { isFavorite, toggleFavorite } = useToggleFavorite();
  const [manualSelection, setManualSelection] = useState<PlaceSelection | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState<string | null>(null);
  const [favoriteMessage, setFavoriteMessage] = useState<string | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);

  const reverseGeocodeQuery = useQuery({
    queryKey: coords
      ? geocodeQueryKeys.reverse({ lat: coords.lat, lon: coords.lon })
      : geocodeQueryKeys.all,
    queryFn: () => fetchReverseGeocode(coords!.lat, coords!.lon),
    enabled: Boolean(coords),
    staleTime: 5 * 60 * 1000,
  });

  const autoSelection = useMemo(() => {
    if (!coords) return null;
    const name = reverseGeocodeQuery.data?.[0]?.name ?? "현재 위치";
    return {
      id: buildPlaceId(coords),
      name,
      lat: coords.lat,
      lon: coords.lon,
    };
  }, [coords, reverseGeocodeQuery.data]);

  const selection = manualSelection ?? autoSelection;

  const currentQuery = useQuery({
    queryKey: selection
      ? weatherQueryKeys.current({ lat: selection.lat, lon: selection.lon })
      : weatherQueryKeys.all,
    queryFn: () => fetchCurrentWeather(selection!.lat, selection!.lon),
    enabled: Boolean(selection),
    staleTime: 5 * 60 * 1000,
  });

  const hourlyQuery = useQuery({
    queryKey: selection
      ? weatherQueryKeys.onecall({ lat: selection.lat, lon: selection.lon })
      : weatherQueryKeys.all,
    queryFn: () => fetchHourlyForecast(selection!.lat, selection!.lon),
    enabled: Boolean(selection),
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

  const handleSearchSelect = async (result: { displayName: string }) => {
    setSearchMessage(null);
    setFavoriteMessage(null);
    setIsGeocoding(true);
    try {
      const formattedQuery = `${result.displayName.replace(/-/g, " ")}, KR`;
      const data = await queryClient.fetchQuery({
        queryKey: geocodeQueryKeys.forward({ query: formattedQuery }),
        queryFn: () => fetchForwardGeocode(formattedQuery),
        staleTime: 5 * 60 * 1000,
      });
      const location = data[0];
      if (!location) {
        setSearchMessage("검색된 장소가 없습니다.");
        return;
      }
      setManualSelection({
        id: buildPlaceId({ lat: location.lat, lon: location.lon }),
        name: location.name,
        lat: location.lat,
        lon: location.lon,
      });
      setSearchQuery("");
    } catch {
      setSearchMessage("장소 정보를 불러오지 못했습니다.");
    } finally {
      setIsGeocoding(false);
    }
  };

  const toggleSelectedFavorite = () => {
    if (!selection) return;
    const result = toggleFavorite({
      name: selection.name,
      lat: selection.lat,
      lon: selection.lon,
    });
    if (result.status === "limit") {
      setFavoriteMessage("즐겨찾기는 최대 6개까지 추가할 수 있습니다.");
    } else {
      setFavoriteMessage(null);
    }
  };

  const isSelectedFavorite = selection
    ? isFavorite(buildPlaceId({ lat: selection.lat, lon: selection.lon }))
    : false;

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <p className="text-sm text-slate-400">현재 선택된 장소</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold">
            {selection ? selection.name : "장소를 선택하세요"}
          </h1>
          {selection ? (
            <button
              className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200"
              onClick={toggleSelectedFavorite}
            >
              {isSelectedFavorite ? "즐겨찾기 삭제" : "즐겨찾기 추가"}
            </button>
          ) : null}
          {favoriteMessage ? (
            <p className="text-xs text-rose-300">{favoriteMessage}</p>
          ) : null}
        </div>
        {locationError ? (
          <p className="mt-2 text-xs text-rose-300">{locationError}</p>
        ) : null}
        {isDetecting && !selection ? (
          <p className="mt-2 text-xs text-slate-400">위치 확인 중...</p>
        ) : null}
      </header>

      <main className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-8">
        <PlaceSearch
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSelect={handleSearchSelect}
          isLoading={isGeocoding}
        />
        {searchMessage ? (
          <p className="text-sm text-rose-300">{searchMessage}</p>
        ) : null}

        {selection ? (
          <>
            <WeatherSummary
              locationName={selection.name}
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
          </>
        ) : (
          <EmptyState message="날씨 정보를 보려면 위치를 허용하거나 장소를 선택하세요." />
        )}

        <FavoritesBoard
          onSelectPlace={(placeId) => navigate(`/place/${placeId}`)}
          limitMessage={favoriteMessage}
        />
      </main>
    </div>
  );
}
