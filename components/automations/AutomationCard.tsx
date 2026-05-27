"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  KeyRound,
  UserPlus,
  Clock,
  ArrowLeftRight,
  Bell,
  MessageSquare,
  Wrench,
  ArrowRight,
  Flag,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { cn, formatRelativeTime } from "@/lib/utils";
import type {
  Automation,
  AutomationTrigger,
  AutomationAction,
} from "@/lib/types";

// ─── Trigger config ───────────────────────────────────────

const triggerConfig: Record<
  AutomationTrigger,
  { icon: React.ReactNode; label: string; color: string }
> = {
  keyword: {
    icon: <KeyRound size={16} />,
    label: "Palabra clave",
    color: "text-blue-400",
  },
  "new-lead": {
    icon: <UserPlus size={16} />,
    label: "Nuevo lead",
    color: "text-violet-400",
  },
  "time-delay": {
    icon: <Clock size={16} />,
    label: "Tiempo",
    color: "text-amber-400",
  },
  "status-change": {
    icon: <ArrowLeftRight size={16} />,
    label: "Cambio de estado",
    color: "text-cyan-400",
  },
};

// ─── Action config ────────────────────────────────────────

const actionConfig: Record<
  AutomationAction,
  { icon: React.ReactNode; label: string; color: string }
> = {
  "change-priority": {
    icon: <Flag size={14} />,
    label: "Cambiar prioridad",
    color: "text-amber-400 bg-amber-500/10",
  },
  "move-pipeline": {
    icon: <ArrowRight size={14} />,
    label: "Mover pipeline",
    color: "text-blue-400 bg-blue-500/10",
  },
  "assign-tech": {
    icon: <Wrench size={14} />,
    label: "Asignar técnico",
    color: "text-purple-400 bg-purple-500/10",
  },
  "send-message": {
    icon: <MessageSquare size={14} />,
    label: "Enviar mensaje",
    color: "text-sky-400 bg-sky-500/10",
  },
  notify: {
    icon: <Bell size={14} />,
    label: "Notificar",
    color: "text-rose-400 bg-rose-500/10",
  },
};

// ─── Props ────────────────────────────────────────────────

interface AutomationCardProps {
  automation: Automation;
  onToggle: (id: string) => void;
  isExecuting: boolean;
  index: number;
}

// ─── Component ────────────────────────────────────────────

export function AutomationCard({
  automation,
  onToggle,
  isExecuting,
  index,
}: AutomationCardProps) {
  const trigger = triggerConfig[automation.trigger];
  const activeCount = automation.actions.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
        ease: "easeOut",
      }}
      layout
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-white/[0.04] p-5 transition-all duration-300",
        automation.active
          ? "border-l-2 border-l-emerald-500 border-white/[0.06]"
          : "border-white/[0.06] opacity-50",
        isExecuting &&
          "ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/10",
        "hover:border-white/[0.12] hover:shadow-lg hover:shadow-black/20",
        "card-hover"
      )}
    >
      {/* ── Top row: name + toggle + meta ──────────────── */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
            <Zap size={18} className="text-emerald-400" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white">
              {automation.name}
            </h3>
            <p className="truncate text-xs text-zinc-500">
              {automation.description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {/* Last run — hidden on small screens */}
          {automation.lastRun && (
            <span className="hidden text-xs text-zinc-500 md:block">
              {formatRelativeTime(automation.lastRun)}
            </span>
          )}

          {/* Run count badge */}
          <Badge
            variant="secondary"
            className="rounded-full px-2 text-[11px] font-medium"
          >
            {automation.runCount} ejecs.
          </Badge>

          {/* Active toggle */}
          <Switch
            checked={automation.active}
            onCheckedChange={() => onToggle(automation.id)}
            size="sm"
          />
        </div>
      </div>

      {/* ── Flow: WHEN → THEN ─────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* WHEN — trigger */}
        <div
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-2",
            trigger.color.replace("text-", "bg-").replace("-400", "-500/10"),
            trigger.color
          )}
        >
          {trigger.icon}
          <span className="text-xs font-medium whitespace-nowrap">
            {trigger.label}:{" "}
            <span className="font-normal opacity-80">
              &ldquo;{automation.triggerValue}&rdquo;
            </span>
          </span>
        </div>

        {/* Arrow connector */}
        <ArrowRight size={18} className="shrink-0 text-zinc-600" />

        {/* THEN — actions */}
        <div className="flex flex-wrap gap-1.5">
          {automation.actions.map((action, i) => {
            const cfg = actionConfig[action.type];
            return (
              <span
                key={`${i}-${action.type}`}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium",
                  cfg.color
                )}
              >
                {cfg.icon}
                {cfg.label}
              </span>
            );
          })}
        </div>

        {/* Action count */}
        {activeCount > 1 && (
          <span className="text-[11px] text-zinc-600">
            ({activeCount} acciones)
          </span>
        )}
      </div>

      {/* ── Execution flash overlay ──────────────────── */}
      {isExecuting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none absolute inset-0 rounded-xl bg-emerald-500/5"
        />
      )}
    </motion.div>
  );
}
