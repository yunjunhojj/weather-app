import { useEffect, useState } from "react";

type LocationState = {
  coords: { lat: number; lon: number } | null;
  error: string | null;
  isLoading: boolean;
};

export function useDetectLocation() {
  const hasGeolocation =
    typeof navigator !== "undefined" && "geolocation" in navigator;
  const [state, setState] = useState<LocationState>({
    coords: null,
    error: hasGeolocation ? null : "위치 정보를 사용할 수 없습니다.",
    isLoading: hasGeolocation,
  });

  useEffect(() => {
    if (!hasGeolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coords: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          error: null,
          isLoading: false,
        });
      },
      () => {
        setState({
          coords: null,
          error: "위치 접근이 허용되지 않았습니다.",
          isLoading: false,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
      },
    );
  }, []);

  return state;
}
