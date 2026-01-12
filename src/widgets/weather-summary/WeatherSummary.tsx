import { EmptyState } from "@/shared/ui/empty-state/EmptyState";
import { Skeleton } from "@/shared/ui/skeleton/Skeleton";

type WeatherSummaryProps = {
  locationName: string;
  temperature?: number;
  min?: number;
  max?: number;
  description?: string;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  isEmpty?: boolean;
};

export function WeatherSummary({
  locationName,
  temperature,
  min,
  max,
  description,
  isLoading,
  isError,
  onRetry,
  isEmpty,
}: WeatherSummaryProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <Skeleton className="h-4 w-24" />
        <div className="mt-4 grid gap-3">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        message="날씨 정보를 불러오지 못했습니다."
        actionLabel="다시 시도"
        onAction={onRetry}
      />
    );
  }

  if (isEmpty) {
    return <EmptyState message="해당 장소의 정보가 제공되지 않습니다." />;
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-sm text-slate-400">현재 요약</h2>
      <div className="mt-3 flex flex-wrap items-end gap-4">
        <p className="text-5xl font-semibold">{temperature?.toFixed(0)}°</p>
        <div className="text-sm text-slate-400">
          <p>
            최저 {min?.toFixed(0)}° / 최고 {max?.toFixed(0)}°
          </p>
          {description ? <p className="mt-1">{description}</p> : null}
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">{locationName}</p>
    </div>
  );
}
