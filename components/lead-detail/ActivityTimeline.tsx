"use client";

import * as React from "react";
import { motion } from "framer-motion";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatRelativeTime } from "@/lib/utils";
import type { Activity } from "@/lib/types";
import { cn } from "@/lib/utils";

// ─── Activity type config ───────────────────────────────────

const activityConfig: Record<
  Activity["type"],
  { label: string; dotColor: string; icon: React.ReactNode }
> = {
  "lead-created": {
    label: "Nuevo lead",
    dotColor: "bg-emerald-500",
    icon: <UserPlus size={12} />,
  },
  "message-received": {
    label: "Mensaje",
    dotColor: "bg-blue-500",
    icon: <MessageSquare size={12} />,
  },
  "status-changed": {
    label: "Cambio de etapa",
    dotColor: "bg-amber-500",
    icon: <ArrowRight size={12} />,
  },
  "tech-assigned": {
    label: "Técnico asignado",
    dotColor: "bg-violet-500",
    icon: <Wrench size={12} />,
  },
  "automation-run": {
    label: "Automatización",
    dotColor: "bg-cyan-500",
    icon: <Zap size={12} />,
  },
  "budget-sent": {
    label: "Presupuesto",
    dotColor: "bg-emerald-500",
    icon: <DollarSign size={12} />,
  },
  "note-added": {
    label: "Nota",
    dotColor: "bg-zinc-500",
    icon: <FileText size={12} />,
  },
};

// ─── Props ─────────────────────────────────────────────────

interface ActivityTimelineProps {
  activities: Activity[];
  leadId: string;
}

// ─── ActivityTimeline ──────────────────────────────────────

export function ActivityTimeline({
  activities,
  leadId,
}: ActivityTimelineProps) {
  // Filter activities for this lead and sort newest first
  const leadActivities = React.useMemo(
    () =>
      activities
        .filter((a) => a.leadId === leadId)
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()),
    [activities, leadId]
  );

  // ── Empty state ────────────────────────────────────────
  if (leadActivities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-12">
        <div className="flex size-12 items-center justify-center rounded-full bg-white/[0.04]">
          <Inbox size={20} className="text-zinc-600" />
        </div>
        <p className="text-sm font-medium text-zinc-500">
          Sin actividad registrada
        </p>
        <p className="text-xs text-zinc-600">
          La actividad aparecerá aquí cuando ocurran eventos
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="max-h-[320px]">
      <div className="relative space-y-0 pr-3">
        {/* Vertical timeline line */}
        <div className="absolute left-[15px] top-2 h-[calc(100%-16px)] w-px bg-white/[0.06]" />

        {leadActivities.map((activity, index) => {
          const config =
            activityConfig[activity.type] ?? activityConfig["note-added"];

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="group relative flex items-start gap-3 pb-4 pl-8 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className={cn(
                  "absolute left-[9px] top-1 z-10 flex size-[14px] items-center justify-center rounded-full ring-4 ring-[#0a0a0f]",
                  config.dotColor.replace("bg-", "bg-").replace("500", "500/20")
                )}
              >
                <div
                  className={cn(
                    "flex size-[6px] rounded-full",
                    config.dotColor
                  )}
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full",
                      config.dotColor.replace("bg-", "bg-").replace("500", "500/15"),
                      config.dotColor.replace("bg-", "text-").replace("500", "400")
                    )}
                  >
                    {config.icon}
                  </span>
                  <span className="text-xs font-medium text-zinc-500">
                    {config.label}
                  </span>
                  <span className="text-xs text-zinc-600">
                    {formatRelativeTime(activity.timestamp)}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-zinc-300">
                  {activity.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
