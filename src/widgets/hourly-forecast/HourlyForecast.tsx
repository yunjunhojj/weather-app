import { EmptyState } from "@/shared/ui/empty-state/EmptyState";
import { Skeleton } from "@/shared/ui/skeleton/Skeleton";

type HourlyItem = {
  timeLabel: string;
  temp: number;
  description?: string;
};

type HourlyForecastProps = {
  items?: HourlyItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  isEmpty?: boolean;
};

export function HourlyForecast({
  items,
  isLoading,
  isError,
  onRetry,
  isEmpty,
}: HourlyForecastProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <Skeleton className="h-4 w-20" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        message="시간대별 데이터를 불러오지 못했습니다."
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
      <h2 className="text-sm text-slate-400">시간대별</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300 sm:grid-cols-4">
        {items?.map((item) => (
          <li key={item.timeLabel} className="rounded-xl bg-slate-800/60 px-3 py-2">
            <p>{item.timeLabel}</p>
            <p className="text-slate-200">{item.temp.toFixed(0)}°</p>
            {item.description ? (
              <p className="text-xs text-slate-400">{item.description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
