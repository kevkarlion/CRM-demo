"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { generateId, randomBetween } from "@/lib/utils";
import type { RealtimeEvent, RealtimeEventType } from "@/lib/types";
import { mockMessages } from "@/lib/mock-data";

// ─── Tipos ─────────────────────────────────────────────────

type EventHandler = (event: RealtimeEvent) => void;

interface UseFakeRealtimeReturn {
  events: RealtimeEvent[];
  status: "connected" | "disconnected" | "connecting";
  subscribe: (type: RealtimeEventType, handler: EventHandler) => () => void;
  start: () => void;
  stop: () => void;
  dispatch: (event: RealtimeEvent) => void;
}

// ─── Hook principal ────────────────────────────────────────

export function useFakeRealtime(): UseFakeRealtimeReturn {
  const [events, setEvents] = useState<RealtimeEvent[]>([]);
  const [status, setStatus] = useState<
    "connected" | "disconnected" | "connecting"
  >("connecting");

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const handlersRef = useRef<Map<RealtimeEventType, EventHandler[]>>(new Map());
  const maxEvents = 100;

  const dispatch = useCallback((event: RealtimeEvent) => {
    setEvents((prev) => {
      const next = [event, ...prev];
      return next.length > maxEvents ? next.slice(0, maxEvents) : next;
    });

    const handlers = handlersRef.current.get(event.type);
    if (handlers) {
      handlers.forEach((fn) => fn(event));
    }
  }, []);

  const subscribe = useCallback(
    (type: RealtimeEventType, handler: EventHandler): (() => void) => {
      if (!handlersRef.current.has(type)) {
        handlersRef.current.set(type, []);
      }
      handlersRef.current.get(type)!.push(handler);

      return () => {
        const arr = handlersRef.current.get(type);
        if (arr) {
          const idx = arr.indexOf(handler);
          if (idx !== -1) arr.splice(idx, 1);
        }
      };
    },
    []
  );

  const start = useCallback(() => {
    if (intervalRef.current) return;

    setStatus("connecting");
    setTimeout(() => setStatus("connected"), 800);

    intervalRef.current = setInterval(() => {
      const eventType: RealtimeEventType = (["new-message", "lead-moved", "notification", "automation-triggered", "status-change"] as const)[
        Math.floor(Math.random() * 5)
      ];

      let event: RealtimeEvent;

      switch (eventType) {
        case "new-message": {
          const randomMsg = mockMessages[Math.floor(Math.random() * mockMessages.length)];
          event = {
            id: generateId(),
            type: "new-message",
            data: {
              messageId: randomMsg.id,
              leadId: randomMsg.leadId,
              content: randomMsg.content,
              type: randomMsg.type,
            },
            timestamp: new Date(),
          };
          break;
        }
        case "lead-moved": {
          const stages = [
            "nueva-consulta",
            "esperando-info",
            "calificado",
            "presupuesto-enviado",
            "aprobado",
            "agendado",
            "completado",
          ];
          const from = stages[Math.floor(Math.random() * (stages.length - 1))];
          const to = stages[Math.min(stages.indexOf(from) + 1, stages.length - 1)];
          event = {
            id: generateId(),
            type: "lead-moved",
            data: { from, to },
            timestamp: new Date(),
          };
          break;
        }
        case "notification": {
          event = {
            id: generateId(),
            type: "notification",
            data: {
              title: "Novedad",
              message: "Tienes una nueva actualización en el panel",
            },
            timestamp: new Date(),
          };
          break;
        }
        case "automation-triggered": {
          event = {
            id: generateId(),
            type: "automation-triggered",
            data: {
              automationName: "Urgencia inmediata",
              action: "Notificar equipo",
            },
            timestamp: new Date(),
          };
          break;
        }
        case "status-change": {
          event = {
            id: generateId(),
            type: "status-change",
            data: {
              leadName: "Lead activo",
              newStatus: "urgent",
            },
            timestamp: new Date(),
          };
          break;
        }
        default:
          event = {
            id: generateId(),
            type: "notification",
            data: { title: "Evento", message: "Evento simulado" },
            timestamp: new Date(),
          };
      }

      dispatch(event);
    }, randomBetween(8000, 15000));
  }, [dispatch]);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setStatus("disconnected");
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    events,
    status,
    subscribe,
    start,
    stop,
    dispatch,
  };
}
