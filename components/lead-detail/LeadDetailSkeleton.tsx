"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── LeadDetailSkeleton ─────────────────────────────────────

export function LeadDetailSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-start gap-5 rounded-xl border border-white/[0.06] bg-white/[0.04] p-6">
        <Skeleton className="size-16 rounded-full bg-white/[0.06]" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-7 w-48 rounded-md bg-white/[0.06]" />
          <div className="flex gap-2">
            <Skeleton className="h-5 w-16 rounded-full bg-white/[0.06]" />
            <Skeleton className="h-5 w-24 rounded-full bg-white/[0.06]" />
            <Skeleton className="h-5 w-14 rounded-full bg-white/[0.06]" />
          </div>
          <Skeleton className="h-4 w-64 rounded-md bg-white/[0.06]" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-32 rounded-lg bg-white/[0.06]" />
          <Skeleton className="h-9 w-36 rounded-lg bg-white/[0.06]" />
        </div>
      </div>

      {/* Two column layout skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[60%_40%]">
        {/* Left column */}
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
            >
              <Skeleton className="mb-4 h-4 w-36 rounded-md bg-white/[0.06]" />
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <Skeleton
                    key={j}
                    className="h-3 w-full rounded-md bg-white/[0.06]"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
            >
              <Skeleton className="mb-4 h-4 w-32 rounded-md bg-white/[0.06]" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, j) => (
                  <Skeleton
                    key={j}
                    className="h-12 w-full rounded-md bg-white/[0.06]"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
