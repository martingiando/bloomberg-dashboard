import { Skeleton } from "@/components/ui/skeleton";

export function SummarySkeleton() {
  return (
    <div className="flex flex-col h-full gap-3">
      <div>
        <Skeleton className="h-3 w-40 bg-border-widget" />
        <Skeleton className="h-9 w-56 mt-2 bg-border-widget" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-6 w-24 rounded-full bg-border-widget" />
        <Skeleton className="h-6 w-28 rounded-full bg-border-widget" />
      </div>
      <div className="flex-1 min-h-0 flex flex-col justify-end gap-1">
        <Skeleton className="h-[60%] w-full rounded bg-border-widget" />
      </div>
    </div>
  );
}

export function AllocationSkeleton() {
  return (
    <div className="flex flex-col h-full gap-2">
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <Skeleton className="h-32 w-32 rounded-full bg-border-widget" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-2.5 h-2.5 rounded-full bg-border-widget" />
            <Skeleton className="h-3 w-16 bg-border-widget" />
          </div>
          <Skeleton className="h-3 w-10 bg-border-widget" />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-2.5 h-2.5 rounded-full bg-border-widget" />
            <Skeleton className="h-3 w-24 bg-border-widget" />
          </div>
          <Skeleton className="h-3 w-10 bg-border-widget" />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-2.5 h-2.5 rounded-full bg-border-widget" />
            <Skeleton className="h-3 w-12 bg-border-widget" />
          </div>
          <Skeleton className="h-3 w-10 bg-border-widget" />
        </div>
      </div>
    </div>
  );
}

export function NewsSkeleton() {
  return (
    <div className="flex flex-col gap-3 h-full">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex gap-3 pb-3 border-b border-border-widget last:border-b-0"
        >
          <Skeleton className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-border-widget" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full bg-border-widget" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-2.5 w-16 bg-border-widget" />
              <Skeleton className="h-2.5 w-12 bg-border-widget" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HoldingsSkeleton() {
  return (
    <div className="h-full">
      <div className="flex items-center gap-4 py-2 px-3 border-b border-border-widget">
        {[80, 72, 48, 48, 56].map((w, i) => (
          <Skeleton key={i} className="h-3 bg-border-widget" style={{ width: w }} />
        ))}
      </div>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="flex items-center gap-4 py-2.5 px-3 border-b border-border-widget/50"
        >
          <Skeleton className="h-3.5 w-28 bg-border-widget" />
          <Skeleton className="h-3.5 w-20 bg-border-widget" />
          <Skeleton className="h-3.5 w-16 bg-border-widget" />
          <Skeleton className="h-3.5 w-12 bg-border-widget" />
          <Skeleton className="h-3.5 w-20 bg-border-widget" />
        </div>
      ))}
    </div>
  );
}
