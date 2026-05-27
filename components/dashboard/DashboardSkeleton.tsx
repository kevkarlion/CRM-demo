"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── DashboardSkeleton ──────────────────────────────────────

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Metrics grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <Skeleton className="mb-3 h-3 w-20 rounded-md bg-white/[0.06]" />
            <Skeleton className="mb-3 h-8 w-16 rounded-md bg-white/[0.06]" />
            <Skeleton className="h-3 w-24 rounded-md bg-white/[0.06]" />
          </div>
        ))}
      </div>

      {/* Main content row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[60%_40%]">
        {/* Chart skeleton */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <Skeleton className="mb-6 h-4 w-36 rounded-md bg-white/[0.06]" />
          <Skeleton className="h-[220px] w-full rounded-lg bg-white/[0.06]" />
        </div>

        {/* Activity feed skeleton */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <Skeleton className="mb-4 h-4 w-32 rounded-md bg-white/[0.06]" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3">
                <Skeleton className="size-6 shrink-0 rounded-full bg-white/[0.06]" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3 w-full rounded-md bg-white/[0.06]" />
                  <Skeleton className="h-2.5 w-16 rounded-md bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Conversion chart skeleton */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <Skeleton className="mb-6 h-4 w-40 rounded-md bg-white/[0.06]" />
          <Skeleton className="h-[200px] w-full rounded-lg bg-white/[0.06]" />
        </div>

        {/* Urgency list skeleton */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <Skeleton className="mb-4 h-4 w-24 rounded-md bg-white/[0.06]" />
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg px-4 py-3">
                <Skeleton className="mt-0.5 size-6 shrink-0 rounded-full bg-white/[0.06]" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3 w-32 rounded-md bg-white/[0.06]" />
                  <Skeleton className="h-2.5 w-full rounded-md bg-white/[0.06]" />
                  <Skeleton className="h-2.5 w-20 rounded-md bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
