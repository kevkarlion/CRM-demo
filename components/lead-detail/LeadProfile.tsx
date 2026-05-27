"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Wrench,
  AlertTriangle,
  Clock,
  Calendar,
  FileText,
  UserPlus,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatRelativeTime, formatPhone, formatDate } from "@/lib/utils";
import {
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  STAGE_LABELS,
  type Lead,
} from "@/lib/types";

// ─── Helpers ────────────────────────────────────────────────

const STATUS_LABELS: Record<string, string> = {
  active: "Activo",
  pending: "Pendiente",
  converted: "Convertido",
  lost: "Perdido",
};

const STATUS_COLORS: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  converted: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  lost: "bg-zinc-500/15 text-zinc-400 border-zinc-500/25",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function getPriorityColor(priority: string): string {
  switch (priority) {
    case "urgent":
      return "text-red-400 bg-red-500/10 border-red-500/25";
    case "high":
      return "text-amber-400 bg-amber-500/10 border-amber-500/25";
    case "medium":
      return "text-blue-400 bg-blue-500/10 border-blue-500/25";
    case "low":
      return "text-zinc-400 bg-zinc-500/10 border-zinc-500/25";
    default:
      return "text-zinc-400 bg-zinc-500/10 border-zinc-500/25";
  }
}

// ─── Props ─────────────────────────────────────────────────

interface LeadProfileProps {
  lead: Lead;
}

// ─── LeadProfile ────────────────────────────────────────────

export function LeadProfile({ lead }: LeadProfileProps) {
  const initials = getInitials(lead.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.04] p-6"
    >
      {/* Glass shine */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -inset-x-20 -top-20 h-40 w-[calc(100%+160px)] rotate-12 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        {/* Left: Avatar + Info */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          {/* Avatar */}
          <Avatar size="lg" className="size-16">
            {lead.avatar ? (
              <img src={lead.avatar} alt={lead.name} />
            ) : (
              <AvatarFallback className="bg-emerald-500/15 text-lg font-bold text-emerald-400">
                {initials}
              </AvatarFallback>
            )}
          </Avatar>

          {/* Info */}
          <div className="space-y-3">
            {/* Name */}
            <h1 className="text-2xl font-bold text-white">{lead.name}</h1>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Priority */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  PRIORITY_COLORS[lead.priority] ??
                    "bg-zinc-500/10 text-zinc-400 border-zinc-500/25"
                )}
              >
                <AlertTriangle size={11} />
                {PRIORITY_LABELS[lead.priority] ?? lead.priority}
              </span>

              {/* Pipeline Stage */}
              <Badge
                variant="secondary"
                className="bg-white/[0.06] text-zinc-300"
              >
                {STAGE_LABELS[lead.pipelineStage] ?? lead.pipelineStage}
              </Badge>

              {/* Status */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  STATUS_COLORS[lead.status] ??
                    "bg-zinc-500/10 text-zinc-400 border-zinc-500/25"
                )}
              >
                {STATUS_LABELS[lead.status] ?? lead.status}
              </span>
            </div>

            {/* Contact info row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Phone size={13} />
                {formatPhone(lead.phone)}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail size={13} />
                {lead.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} />
                {lead.location}
              </span>
            </div>

            {/* Equipment + Problem */}
            <div className="space-y-1 rounded-lg bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-300">
                <Wrench size={14} className="text-emerald-400" />
                {lead.equipment}
              </div>
              <div className="flex items-start gap-1.5 text-sm text-zinc-400">
                <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-400" />
                <span>{lead.problem}</span>
              </div>
            </div>

            {/* Last contact */}
            <div className="flex items-center gap-3 text-xs text-zinc-600">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                Último contacto: {formatRelativeTime(lead.lastContact)}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                Creado: {formatDate(lead.createdAt)}
              </span>
              {lead.value && (
                <span className="font-medium text-zinc-500">
                  Valor: ${lead.value.toLocaleString("es-AR")}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Action buttons */}
        <div className="flex shrink-0 flex-col gap-2 sm:items-end">
          <Button
            variant="secondary"
            size="sm"
            className="w-full gap-1.5 bg-white/[0.06] text-zinc-300 hover:bg-white/[0.1] sm:w-auto"
          >
            <FileText size={14} />
            Agregar nota
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="w-full gap-1.5 bg-white/[0.06] text-zinc-300 hover:bg-white/[0.1] sm:w-auto"
          >
            <UserPlus size={14} />
            Asignar técnico
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
