import { useSyncExternalStore } from "react";

import {
  getFavorites,
  subscribeFavorites,
} from "@/shared/lib/storage/favorites";

export function useFavorites() {
  const favorites = useSyncExternalStore(
    subscribeFavorites,
    getFavorites,
    getFavorites,
  );

  return { favorites };
}
