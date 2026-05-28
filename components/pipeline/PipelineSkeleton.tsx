"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── Card Skeleton ──────────────────────────────────────────

function CardSkeleton() {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.04] p-3">
      {/* Avatar + name */}
      <div className="mb-3 flex items-center gap-2">
        <Skeleton className="size-6 rounded-full bg-white/[0.06]" />
        <Skeleton className="h-3 w-24 rounded-md bg-white/[0.06]" />
      </div>
      {/* Problem */}
      <div className="mb-3 space-y-1.5">
        <Skeleton className="h-2.5 w-full rounded-md bg-white/[0.06]" />
        <Skeleton className="h-2.5 w-3/4 rounded-md bg-white/[0.06]" />
      </div>
      {/* Badge + value */}
      <div className="mb-3 flex gap-1.5">
        <Skeleton className="h-4 w-14 rounded-full bg-white/[0.06]" />
        <Skeleton className="ml-auto h-4 w-16 rounded-md bg-white/[0.06]" />
      </div>
      {/* Tags + time */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <Skeleton className="h-3 w-10 rounded-full bg-white/[0.06]" />
          <Skeleton className="h-3 w-12 rounded-full bg-white/[0.06]" />
        </div>
        <Skeleton className="h-3 w-12 rounded-md bg-white/[0.06]" />
      </div>
    </div>
  );
}

// ─── Column Skeleton ────────────────────────────────────────

function ColumnSkeleton() {
  return (
    <div className="flex w-[260px] shrink-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
      {/* Header */}
      <div className="px-3 py-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-28 rounded-lg bg-white/[0.06]" />
          <Skeleton className="ml-auto h-5 w-7 rounded-full bg-white/[0.06]" />
        </div>
      </div>
      {/* Cards */}
      <div className="space-y-2 p-3 pt-1">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

// ─── Pipeline Skeleton ──────────────────────────────────────

export function PipelineSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: 7 }).map((_, i) => (
        <ColumnSkeleton key={i} />
      ))}
    </div>
  );
}
