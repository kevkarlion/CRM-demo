"use client";

import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// ─── Conversation Sidebar Skeleton ───────────────────────────

function ConversationListSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
      {/* Search bar */}
      <div className="shrink-0 border-b border-white/[0.06] p-3">
        <Skeleton className="h-9 w-full rounded-lg bg-white/[0.06]" />
      </div>

      {/* Filter tabs */}
      <div className="shrink-0 border-b border-white/[0.06] px-3 py-2">
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-7 flex-1 rounded-md bg-white/[0.06]" />
          ))}
        </div>
      </div>

      {/* Conversation items */}
      <div className="min-h-0 flex-1 space-y-0.5 p-1.5">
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
    </div>
  );
}

// ─── Chat Panel Skeleton ─────────────────────────────────────

function ChatPanelSkeleton() {
  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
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
  );
}

// ─── ConversationSkeleton ────────────────────────────────────
// Responsive skeleton that matches the inbox layout:
// Desktop: left sidebar + chat panel side by side
// Mobile: conversation list skeleton only (matches view-switching)

export function ConversationSkeleton() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Mobile: show conversation list skeleton (matches default mobile view)
  if (isMobile) {
    return (
      <div className="flex h-[calc(100vh-8rem)]">
        <div className="flex flex-1 flex-col">
          <ConversationListSkeleton />
        </div>
      </div>
    );
  }

  // Desktop: show sidebar + chat skeleton
  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Left panel — conversation list */}
      <div className="hidden w-[380px] shrink-0 md:block">
        <ConversationListSkeleton />
      </div>

      {/* Right side: Lead bar + Chat */}
      <div className="flex flex-1 flex-col gap-3">
        {/* Lead info bar skeleton */}
        <div className="flex items-center gap-4 rounded-xl bg-white/[0.02] px-5 py-3">
          <Skeleton className="size-10 shrink-0 rounded-full bg-white/[0.06]" />
          <div className="min-w-0 space-y-1.5">
            <Skeleton className="h-4 w-28 rounded-md bg-white/[0.06]" />
            <Skeleton className="h-3 w-20 rounded-md bg-white/[0.06]" />
          </div>
          <Skeleton className="ml-auto hidden h-5 w-16 rounded-md bg-white/[0.06] sm:block" />
          <Skeleton className="hidden h-5 w-20 rounded-md bg-white/[0.06] sm:block" />
        </div>

        <ChatPanelSkeleton />
      </div>
    </div>
  );
}
