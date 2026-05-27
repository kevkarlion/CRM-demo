"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── MetricsSkeleton ────────────────────────────────────────

export function MetricsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="space-y-1.5">
        <Skeleton className="h-7 w-28 rounded-md bg-white/[0.06]" />
        <Skeleton className="h-4 w-52 rounded-md bg-white/[0.06]" />
      </div>

      {/* Metric cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <Skeleton className="h-3 w-20 rounded-md bg-white/[0.06]" />
                <Skeleton className="h-8 w-14 rounded-md bg-white/[0.06]" />
              </div>
              <Skeleton className="size-10 rounded-lg bg-white/[0.06]" />
            </div>
            <Skeleton className="mt-4 h-3 w-24 rounded-md bg-white/[0.06]" />
          </div>
        ))}
      </div>

      {/* Chart skeletons */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <Skeleton className="mb-6 h-4 w-36 rounded-md bg-white/[0.06]" />
            <Skeleton className="h-[260px] w-full rounded-lg bg-white/[0.06]" />
          </div>
        ))}
      </div>
    </div>
  );
}
