"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  Zap,
  AlertCircle,
  User,
  Wrench,
  ExternalLink,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { formatRelativeTime, formatPhone } from "@/lib/utils";
import type { Lead, Activity, Automation } from "@/lib/types";
import {
  STAGE_LABELS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from "@/lib/types";

// ─── Props ──────────────────────────────────────────────────

interface LeadPanelProps {
  lead: Lead | null;
  activities: Activity[];
  automations: Automation[];
}

// ─── Helpers ────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const ACTIVITY_ICONS: Record<string, React.ReactNode> = {
  "lead-created": <Zap size={14} />,
  "message-received": <AlertCircle size={14} />,
  "status-changed": <Clock size={14} />,
  "tech-assigned": <User size={14} />,
  "automation-run": <Zap size={14} />,
  "budget-sent": <Wrench size={14} />,
  "note-added": <AlertCircle size={14} />,
};

const ACTIVITY_COLORS: Record<string, string> = {
  "lead-created": "text-emerald-400",
  "message-received": "text-blue-400",
  "status-changed": "text-amber-400",
  "tech-assigned": "text-violet-400",
  "automation-run": "text-amber-400",
  "budget-sent": "text-emerald-400",
  "note-added": "text-zinc-400",
};

// ─── LeadPanel ──────────────────────────────────────────────

export function LeadPanel({
  lead,
  activities,
  automations,
}: LeadPanelProps) {
  if (!lead) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04]">
        <div className="text-center text-zinc-500">
          <div className="mb-2 text-2xl">👤</div>
          <p className="text-xs">Seleccioná un lead</p>
        </div>
      </div>
    );
  }

  const leadActivities = activities
    .filter((a) => a.leadId === lead.id)
    .slice(0, 4);

  const activeAutomations = automations
    .filter((a) => a.active)
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="flex h-full flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]"
    >
      <div className="flex-1 space-y-0 overflow-y-auto px-5 py-5">
        {/* ── Lead Header ────────────────────────────────── */}
        <div className="flex flex-col items-center gap-3 pb-4 text-center">
          <Avatar className="size-16">
            <AvatarFallback className="bg-white/[0.06] text-lg font-medium text-zinc-300">
              {getInitials(lead.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <Link
              href={`/leads/${lead.id}`}
              className="group inline-flex items-center gap-1.5 text-base font-semibold text-white transition-colors hover:text-emerald-400"
            >
              {lead.name}
              <ExternalLink
                size={14}
                className="text-zinc-600 transition-colors group-hover:text-emerald-400"
              />
            </Link>
            <p className="mt-0.5 text-xs text-zinc-500">{lead.equipment}</p>
          </div>
        </div>

        {/* Badges row */}
        <div className="flex justify-center gap-2 pb-4">
          <Badge
            variant="outline"
            className={cn(
              "border px-2 py-0.5 text-[10px] font-medium",
              PRIORITY_COLORS[lead.priority]
            )}
          >
            {PRIORITY_LABELS[lead.priority]}
          </Badge>
          <Badge
            variant="secondary"
            className="bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
          >
            {STAGE_LABELS[lead.pipelineStage]}
          </Badge>
        </div>

        {/* ── Contact Info ───────────────────────────────── */}
        <div className="space-y-2.5 pb-4">
          <div className="flex items-center gap-2.5 text-sm">
            <Phone size={14} className="shrink-0 text-zinc-500" />
            <span className="text-zinc-300">{formatPhone(lead.phone)}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm">
            <MapPin size={14} className="shrink-0 text-zinc-500" />
            <span className="text-zinc-300">{lead.location}</span>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <Wrench size={14} className="mt-0.5 shrink-0 text-zinc-500" />
            <span className="text-zinc-300">{lead.equipment}</span>
          </div>
        </div>

        {/* Tags */}
        {lead.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pb-4">
            {lead.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[9px] font-normal text-zinc-400"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        <Separator className="mb-4 bg-white/[0.06]" />

        {/* ── Stats ──────────────────────────────────────── */}
        <div className="space-y-3 pb-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              Tiempo sin respuesta
            </p>
            <p className="mt-0.5 text-sm text-zinc-300">
              {formatRelativeTime(lead.lastContact)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              Último contacto
            </p>
            <p className="mt-0.5 text-sm text-zinc-300">
              {formatRelativeTime(lead.lastContact)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              Técnico asignado
            </p>
            <p className="mt-0.5 text-sm text-zinc-300">
              {lead.assignedTech ?? (
                <span className="text-zinc-500 italic">Sin asignar</span>
              )}
            </p>
          </div>
        </div>

        <Separator className="mb-4 bg-white/[0.06]" />

        {/* ── Actividad Reciente ─────────────────────────── */}
        <div className="pb-4">
          <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Actividad Reciente
          </h4>
          {leadActivities.length === 0 ? (
            <p className="text-xs italic text-zinc-600">Sin actividad</p>
          ) : (
            <div className="space-y-3">
              {leadActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-2.5">
                  <span
                    className={cn(
                      "mt-0.5 shrink-0",
                      ACTIVITY_COLORS[act.type] ?? "text-zinc-500"
                    )}
                  >
                    {ACTIVITY_ICONS[act.type] ?? <Clock size={14} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs leading-snug text-zinc-400">
                      {act.description}
                    </p>
                    <p className="mt-0.5 text-[10px] text-zinc-600">
                      {formatRelativeTime(act.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Separator className="mb-4 bg-white/[0.06]" />

        {/* ── Automatizaciones Activas ────────────────────── */}
        <div className="pb-4">
          <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Automatizaciones activas
          </h4>
          {activeAutomations.length === 0 ? (
            <p className="text-xs italic text-zinc-600">Sin automatizaciones</p>
          ) : (
            <div className="space-y-2.5">
              {activeAutomations.map((auto) => (
                <div
                  key={auto.id}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-zinc-300">
                      {auto.name}
                    </p>
                    <p className="truncate text-[10px] text-zinc-600">
                      {auto.trigger === "keyword"
                        ? "Por palabra clave"
                        : auto.trigger === "time-delay"
                          ? "Por tiempo"
                          : auto.trigger === "new-lead"
                            ? "Nuevo lead"
                            : "Cambio de estado"}
                    </p>
                  </div>
                  <Switch
                    checked={auto.active}
                    size="sm"
                    className="shrink-0"
                    disabled
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Action Buttons ─────────────────────────────── */}
        <div className="space-y-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full border-white/[0.08] bg-white/[0.03] text-xs text-zinc-300 hover:bg-white/[0.06]"
          >
            <User size={14} />
            Asignar técnico
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full border-white/[0.08] bg-white/[0.03] text-xs text-zinc-300 hover:bg-white/[0.06]"
          >
            <AlertCircle size={14} />
            Cambiar prioridad
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full border-white/[0.08] bg-white/[0.03] text-xs text-zinc-300 hover:bg-white/[0.06]"
          >
            <Clock size={14} />
            Mover en pipeline
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
