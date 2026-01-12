import { useCallback } from "react";

import { getFavorites, setFavorites } from "@/shared/lib/storage/favorites";

export function useEditFavoriteAlias() {
  const updateAlias = useCallback((id: string, alias?: string) => {
    const favorites = getFavorites();
    const updated = favorites.map((favorite) =>
      favorite.id === id
        ? {
            ...favorite,
            alias: alias?.trim() ? alias.trim() : undefined,
          }
        : favorite,
    );
    setFavorites(updated);
  }, []);

  return { updateAlias };
}
