"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Clock,
  Star,
  FileText,
  ThumbsUp,
  Calendar,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PipelineCard } from "./PipelineCard";
import type { Lead, PipelineStage } from "@/lib/types";
import { STAGE_LABELS } from "@/lib/types";

// ─── Stage visuals ──────────────────────────────────────────

const STAGE_COLORS: Record<PipelineStage, string> = {
  "nueva-consulta": "text-blue-500 bg-blue-500/10 border-blue-500/20",
  "esperando-info": "text-amber-500 bg-amber-500/10 border-amber-500/20",
  calificado: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  "presupuesto-enviado":
    "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
  aprobado: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  agendado: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
  completado: "text-green-500 bg-green-500/10 border-green-500/20",
};

const STAGE_ICONS: Record<PipelineStage, LucideIcon> = {
  "nueva-consulta": MessageCircle,
  "esperando-info": Clock,
  calificado: Star,
  "presupuesto-enviado": FileText,
  aprobado: ThumbsUp,
  agendado: Calendar,
  completado: CheckCircle2,
};

// ─── Props ─────────────────────────────────────────────────

interface PipelineColumnProps {
  stage: PipelineStage;
  leads: Lead[];
  selectedLeadId: string | null;
  flashingLeadId: string | null;
  onLeadClick: (leadId: string) => void;
}

// ─── Component ─────────────────────────────────────────────

export function PipelineColumn({
  stage,
  leads,
  selectedLeadId,
  flashingLeadId,
  onLeadClick,
}: PipelineColumnProps) {
  const Icon = STAGE_ICONS[stage];
  const label = STAGE_LABELS[stage];
  const color = STAGE_COLORS[stage];

  return (
    <div data-stage={stage} className="flex w-[260px] shrink-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
      {/* ── Column Header ──────────────────────────────── */}
      <div className="sticky top-0 z-10 rounded-t-xl bg-[#0a0a0f]/90 px-3 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-2 py-1",
              color,
            )}
          >
            <Icon size={14} />
            <span className="text-xs font-medium">{label}</span>
          </div>
          <span className="ml-auto inline-flex items-center justify-center rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-medium text-zinc-300">
            {leads.length}
          </span>
        </div>
      </div>

      {/* ── Cards Area ─────────────────────────────────── */}
      <div className="min-h-[120px] flex-1 space-y-2 overflow-y-auto p-3 pt-1">
        <AnimatePresence mode="popLayout">
          {leads.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 text-center text-xs text-zinc-500"
            >
              No hay leads
            </motion.p>
          ) : (
            leads.map((lead) => (
              <PipelineCard
                key={lead.id}
                lead={lead}
                isSelected={selectedLeadId === lead.id}
                isFlashing={flashingLeadId === lead.id}
                onClick={() => onLeadClick(lead.id)}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
