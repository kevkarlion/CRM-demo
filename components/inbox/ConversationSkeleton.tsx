"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── ConversationSkeleton ────────────────────────────────────
// 3-panel loading skeleton matching the inbox layout.

export function ConversationSkeleton() {
  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Left panel skeleton */}
      <div className="w-[380px] shrink-0 space-y-3 rounded-xl border border-white/[0.06] bg-white/[0.04] p-4">
        {/* Search bar */}
        <Skeleton className="h-9 w-full rounded-lg bg-white/[0.06]" />

        {/* Filter tabs */}
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-7 flex-1 rounded-md bg-white/[0.06]" />
          ))}
        </div>

        {/* Conversation items */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3 rounded-lg p-3">
            <Skeleton className="size-10 shrink-0 rounded-full bg-white/[0.06]" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-28 rounded-md bg-white/[0.06]" />
                <Skeleton className="h-2.5 w-12 rounded-md bg-white/[0.06]" />
              </div>
              <Skeleton className="h-3 w-full rounded-md bg-white/[0.06]" />
              <Skeleton className="h-3 w-3/4 rounded-md bg-white/[0.06]" />
            </div>
          </div>
        ))}
      </div>

      {/* Center panel skeleton */}
      <div className="flex flex-1 flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
          <Skeleton className="size-10 rounded-full bg-white/[0.06]" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-32 rounded-md bg-white/[0.06]" />
            <Skeleton className="h-3 w-20 rounded-md bg-white/[0.06]" />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 p-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <Skeleton
                className={`rounded-2xl bg-white/[0.06] ${
                  i % 2 === 0 ? "w-3/5" : "w-2/5"
                } h-12`}
              />
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-white/[0.06] p-4">
          <Skeleton className="h-10 w-full rounded-lg bg-white/[0.06]" />
        </div>
      </div>

      {/* Right panel skeleton */}
      <div className="w-[360px] shrink-0 space-y-4 rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="size-16 rounded-full bg-white/[0.06]" />
          <Skeleton className="h-4 w-28 rounded-md bg-white/[0.06]" />
          <Skeleton className="h-3 w-32 rounded-md bg-white/[0.06]" />
        </div>

        {/* Info lines */}
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <Skeleton className="h-2.5 w-16 rounded-md bg-white/[0.06]" />
              <Skeleton className="h-3.5 w-full rounded-md bg-white/[0.06]" />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.06]" />

        {/* Activity items */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-start gap-2">
            <Skeleton className="mt-0.5 size-5 rounded-full bg-white/[0.06]" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-3 w-full rounded-md bg-white/[0.06]" />
              <Skeleton className="h-2.5 w-12 rounded-md bg-white/[0.06]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
