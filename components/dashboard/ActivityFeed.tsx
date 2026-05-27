"use client";

import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  MessageSquare,
  ArrowRight,
  Wrench,
  Zap,
  DollarSign,
  FileText,
  Inbox,
} from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRealtime } from "@/features/realtime/realtime-provider";
import { formatRelativeTime } from "@/lib/utils";
import type { Activity, RealtimeEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

// ─── Activity type config ───────────────────────────────────

const activityConfig: Record<
  Activity["type"],
  { label: string; color: string; icon: React.ReactNode }
> = {
  "lead-created": {
    label: "Nuevo lead",
    color: "bg-emerald-500",
    icon: <UserPlus size={12} />,
  },
  "message-received": {
    label: "Mensaje",
    color: "bg-blue-500",
    icon: <MessageSquare size={12} />,
  },
  "status-changed": {
    label: "Cambio de etapa",
    color: "bg-amber-500",
    icon: <ArrowRight size={12} />,
  },
  "tech-assigned": {
    label: "Técnico asignado",
    color: "bg-violet-500",
    icon: <Wrench size={12} />,
  },
  "automation-run": {
    label: "Automatización",
    color: "bg-cyan-500",
    icon: <Zap size={12} />,
  },
  "budget-sent": {
    label: "Presupuesto",
    color: "bg-emerald-500",
    icon: <DollarSign size={12} />,
  },
  "note-added": {
    label: "Nota",
    color: "bg-zinc-500",
    icon: <FileText size={12} />,
  },
};

// ─── Props ──────────────────────────────────────────────────

interface ActivityFeedProps {
  activities: Activity[];
}

// ─── ActivityItem ───────────────────────────────────────────

function ActivityItem({
  activity,
  index,
}: {
  activity: Activity;
  index: number;
}) {
  const config = activityConfig[activity.type] ?? activityConfig["note-added"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{
        duration: 0.3,
        delay: index * 0.03,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
    >
      {/* Colored dot */}
      <div
        className={cn(
          "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full",
          config.color.replace("bg-", "bg-").replace("500", "500/15"),
          config.color.replace("bg-", "text-")
        )}
      >
        {config.icon}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-zinc-300">
          <span className="font-medium text-zinc-100">
            {activity.leadName}
          </span>{" "}
          <span className="text-zinc-400">{activity.description}</span>
        </p>
        <p className="mt-0.5 text-xs text-zinc-600">
          {formatRelativeTime(activity.timestamp)}
        </p>
      </div>
    </motion.div>
  );
}

// ─── ActivityFeed ───────────────────────────────────────────

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const { events } = useRealtime();
  const [liveActivities, setLiveActivities] =
    useState<Activity[]>(activities);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevLengthRef = useRef(activities.length);

  // Sync initial activities
  useEffect(() => {
    setLiveActivities(activities);
  }, [activities]);

  // Listen for new realtime events and create simulated activities
  useEffect(() => {
    const latestEvent = events[0];
    if (!latestEvent) return;

    // Create a simulated activity from realtime events
    const eventToActivity = (event: RealtimeEvent): Activity | null => {
      const now = new Date();

      switch (event.type) {
        case "new-message":
          return {
            id: `live-${event.id}`,
            type: "message-received",
            description: `Mensaje: "${String(event.data.content ?? "").slice(0, 50)}${String(event.data.content ?? "").length > 50 ? "…" : ""}"`,
            leadName: "Lead activo",
            leadId: String(event.data.leadId ?? ""),
            timestamp: now,
          };
        case "lead-moved":
          return {
            id: `live-${event.id}`,
            type: "status-changed",
            description: `Movido de ${String(event.data.from ?? "")} a ${String(event.data.to ?? "")}`,
            leadName: "Lead activo",
            leadId: "",
            timestamp: now,
          };
        case "automation-triggered":
          return {
            id: `live-${event.id}`,
            type: "automation-run",
            description: `Ejecutada: ${String(event.data.automationName ?? "")}`,
            leadName: "Sistema",
            leadId: "",
            timestamp: now,
          };
        case "notification":
          return {
            id: `live-${event.id}`,
            type: "note-added",
            description: String(event.data.message ?? ""),
            leadName: "Sistema",
            leadId: "",
            timestamp: now,
          };
        case "status-change":
          return {
            id: `live-${event.id}`,
            type: "status-changed",
            description: `Estado actualizado: ${String(event.data.newStatus ?? "")}`,
            leadName: String(event.data.leadName ?? ""),
            leadId: "",
            timestamp: now,
          };
        default:
          return null;
      }
    };

    const activity = eventToActivity(latestEvent);
    if (activity) {
      setLiveActivities((prev) => [activity!, ...prev.slice(0, 49)]);
    }
  }, [events]);

  // Auto-scroll to top when new items arrive
  useEffect(() => {
    if (liveActivities.length > prevLengthRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    prevLengthRef.current = liveActivities.length;
  }, [liveActivities.length]);

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-1 pb-3">
        <h3 className="text-sm font-semibold text-zinc-200">
          Actividad Reciente
        </h3>
        {liveActivities.length > 0 && (
          <span className="text-xs text-zinc-600">
            {liveActivities.length} eventos
          </span>
        )}
      </div>

      {/* Feed */}
      {liveActivities.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12">
          <div className="flex size-12 items-center justify-center rounded-full bg-white/[0.04]">
            <Inbox size={20} className="text-zinc-600" />
          </div>
          <p className="text-sm font-medium text-zinc-500">
            No hay actividad reciente
          </p>
          <p className="text-xs text-zinc-600">
            Las actividades aparecerán aquí en tiempo real
          </p>
        </div>
      ) : (
        <ScrollArea className="flex-1">
          <div ref={scrollRef} className="space-y-0.5 pr-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {liveActivities.slice(0, 5).map((activity, idx) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  index={idx}
                />
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>
      )}

      {/* Show more link — only when there are more than 5 */}
      {liveActivities.length > 5 && (
        <Link
          href="/inbox"
          className="mt-2 flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-zinc-500 transition-colors hover:bg-white/[0.03] hover:text-zinc-300"
        >
          Ver toda la actividad
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
