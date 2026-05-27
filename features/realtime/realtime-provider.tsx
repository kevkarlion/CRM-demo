"use client";

import * as React from "react";
import { createContext, useContext, useEffect, useCallback, useRef, useState } from "react";
import { useFakeRealtime } from "@/hooks/use-fake-realtime";
import type { RealtimeEvent, RealtimeEventType } from "@/lib/types";

// ─── Context ───────────────────────────────────────────────

interface RealtimeContextValue {
  events: RealtimeEvent[];
  status: "connected" | "disconnected" | "connecting";
  subscribe: (type: RealtimeEventType, handler: (event: RealtimeEvent) => void) => () => void;
  lastEvent: RealtimeEvent | null;
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null);

// ─── Provider ──────────────────────────────────────────────

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  const { events, status, subscribe, start } = useFakeRealtime();
  const [lastEvent, setLastEvent] = useState<RealtimeEvent | null>(null);
  const startedRef = useRef(false);

  // Arrancar la simulación al montar
  useEffect(() => {
    if (!startedRef.current) {
      start();
      startedRef.current = true;
    }
  }, [start]);

  // Mantener el último evento
  useEffect(() => {
    if (events.length > 0) {
      setLastEvent(events[0]);
    }
  }, [events]);

  return (
    <RealtimeContext.Provider
      value={{
        events,
        status,
        subscribe,
        lastEvent,
      }}
    >
      {children}
    </RealtimeContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────

export function useRealtime(): RealtimeContextValue {
  const ctx = useContext(RealtimeContext);
  if (!ctx) {
    throw new Error("useRealtime debe usarse dentro de un RealtimeProvider");
  }
  return ctx;
}

// ─── Hook filtrado por tipo ────────────────────────────────

export function useRealtimeEvent(
  type: RealtimeEventType,
  handler: (event: RealtimeEvent) => void
) {
  const { subscribe } = useRealtime();
  const stableHandler = useRef(handler);
  stableHandler.current = handler;

  useEffect(() => {
    const unsub = subscribe(type, (event) => {
      stableHandler.current(event);
    });
    return unsub;
  }, [type, subscribe]);
}
