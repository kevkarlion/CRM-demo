"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Clock } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/utils";
import type { Lead } from "@/lib/types";

// ─── Props ──────────────────────────────────────────────────

interface UrgencyListProps {
  leads: Lead[];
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

function truncateProblem(problem: string, max = 55): string {
  return problem.length > max ? `${problem.slice(0, max)}…` : problem;
}

// ─── UrgencyItem ────────────────────────────────────────────

function UrgencyItem({
  lead,
  index,
}: {
  lead: Lead;
  index: number;
}) {
  const priorityColor =
    lead.priority === "urgent"
      ? "border-l-red-500"
      : lead.priority === "high"
        ? "border-l-amber-500"
        : "border-l-zinc-500";

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={`group flex items-start gap-3 border-l-2 ${priorityColor} rounded-r-lg bg-white/[0.02] px-4 py-3 transition-all duration-200 hover:bg-white/[0.05]`}
    >
      {/* Avatar */}
      <Avatar size="sm" className="mt-0.5">
        <AvatarFallback className="text-[10px]">
          {getInitials(lead.name)}
        </AvatarFallback>
      </Avatar>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-zinc-200">
            {lead.name}
          </span>
          <Badge
            variant="destructive"
            className="h-5 px-1.5 text-[10px] uppercase tracking-wider"
          >
            {lead.priority === "urgent" ? "Urgente" : "Alta"}
          </Badge>
        </div>

        <p className="mt-0.5 text-xs text-zinc-500">
          {truncateProblem(lead.problem)}
        </p>

        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-zinc-600">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {formatRelativeTime(lead.lastContact)}
          </span>
          <span>{lead.equipment}</span>
        </div>
      </div>

      {/* Action */}
      <Button
        variant="ghost"
        size="icon"
        className="mt-0.5 shrink-0 text-zinc-600 opacity-0 transition-all group-hover:opacity-100 hover:text-zinc-300"
      >
        <ArrowRight size={16} />
      </Button>
    </motion.div>
  );
}

// ─── UrgencyList ────────────────────────────────────────────

export function UrgencyList({ leads }: UrgencyListProps) {
  // Filter urgent and high priority leads, take max 5
  const urgentLeads = leads
    .filter((l) => l.priority === "urgent" || l.priority === "high")
    .slice(0, 5);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <AlertTriangle size={15} className="text-rose-400" />
          <h3 className="text-sm font-semibold text-zinc-200">Urgencias</h3>
        </div>
        {urgentLeads.length > 0 && (
          <span className="text-xs text-zinc-600">
            {urgentLeads.length} pendientes
          </span>
        )}
      </div>

      {urgentLeads.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-10">
          <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10">
            <AlertTriangle size={18} className="text-emerald-400" />
          </div>
          <p className="text-sm text-zinc-500">
            No hay urgencias activas
          </p>
          <p className="text-xs text-zinc-600">
            Todos los leads están siendo atendidos
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {urgentLeads.map((lead, idx) => (
            <UrgencyItem key={lead.id} lead={lead} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
