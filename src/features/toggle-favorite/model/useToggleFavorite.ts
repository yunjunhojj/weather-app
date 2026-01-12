import { useCallback, useMemo } from "react";

import type { FavoritePlace } from "@/entities/place/model/favorite";
import { buildPlaceId } from "@/entities/place/model/placeId";
import { getFavorites, setFavorites } from "@/shared/lib/storage/favorites";
import { useFavorites } from "@/features/toggle-favorite/model/useFavorites";

type ToggleInput = {
  name: string;
  lat: number;
  lon: number;
};

type ToggleResult =
  | { status: "added"; favorites: FavoritePlace[] }
  | { status: "removed"; favorites: FavoritePlace[] }
  | { status: "limit"; favorites: FavoritePlace[] };

export function useToggleFavorite(limit = 6) {
  const { favorites } = useFavorites();

  const isFavorite = useCallback(
    (id: string) => favorites.some((favorite) => favorite.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback(
    ({ name, lat, lon }: ToggleInput): ToggleResult => {
      const id = buildPlaceId({ lat, lon });
      const currentFavorites = getFavorites();
      const existing = currentFavorites.find((item) => item.id === id);

      if (existing) {
        const updated = currentFavorites.filter((item) => item.id !== id);
        setFavorites(updated);
        return { status: "removed", favorites: updated };
      }

      if (currentFavorites.length >= limit) {
        return { status: "limit", favorites: currentFavorites };
      }

      const nextItem: FavoritePlace = {
        id,
        name,
        lat,
        lon,
        createdAt: Date.now(),
      };
      const updated = [...currentFavorites, nextItem];
      setFavorites(updated);
      return { status: "added", favorites: updated };
    },
    [limit],
  );

  return useMemo(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
    }),
    [favorites, isFavorite, toggleFavorite],
  );
}
