"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatRelativeTime, formatCurrency } from "@/lib/utils";
import type { Lead } from "@/lib/types";

// ─── Priority border colors ────────────────────────────────

const PRIORITY_BORDER: Record<string, string> = {
  urgent: "border-l-red-500",
  high: "border-l-amber-500",
  medium: "border-l-blue-500",
  low: "border-l-zinc-500",
};

// ─── Helpers ───────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── Props ─────────────────────────────────────────────────

interface PipelineCardProps {
  lead: Lead;
  isSelected?: boolean;
  isFlashing?: boolean;
  onClick?: () => void;
}

// ─── Component ─────────────────────────────────────────────

export function PipelineCard({
  lead,
  isSelected,
  isFlashing,
  onClick,
}: PipelineCardProps) {
  return (
    <motion.div
      layoutId={lead.id}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        ...(isFlashing && {
          borderColor: [
            "rgba(16,185,129,0.8)",
            "rgba(16,185,129,0.3)",
            "rgba(255,255,255,0.08)",
          ],
          boxShadow: [
            "0 0 12px rgba(16,185,129,0.4)",
            "0 0 4px rgba(16,185,129,0.1)",
            "none",
          ],
        }),
      }}
      transition={{
        duration: 0.3,
        ...(isFlashing && {
          borderColor: { duration: 0.8, times: [0, 0.4, 1] },
          boxShadow: { duration: 0.8, times: [0, 0.4, 1] },
        }),
      }}
      exit={{
        opacity: 0,
        y: -10,
        scale: 0.95,
        transition: { duration: 0.2 },
      }}
      whileHover={{
        y: -2,
        transition: { duration: 0.15 },
      }}
      className={cn(
        "cursor-pointer rounded-lg border border-l-2 bg-white/[0.06] p-3 transition-colors",
        "hover:bg-white/[0.08] hover:shadow-lg hover:shadow-black/20",
        PRIORITY_BORDER[lead.priority] || "border-l-zinc-500",
        isSelected && "ring-1 ring-emerald-500/50 border-emerald-500/30",
      )}
      onClick={onClick}
    >
      {/* ── Header: Avatar + Name ──────────────────────── */}
      <div className="mb-2 flex items-center gap-2">
        <Avatar size="sm" className="h-6 w-6">
          <AvatarFallback className="text-[10px]">
            {getInitials(lead.name)}
          </AvatarFallback>
        </Avatar>
        <span className="truncate text-sm font-medium text-white">
          {lead.name}
        </span>
      </div>

      {/* ── Problem description ────────────────────────── */}
      <p className="mb-2 truncate text-xs text-zinc-300">{lead.problem}</p>

      {/* ── Equipment badge + Value ────────────────────── */}
      <div className="mb-2 flex items-center gap-1.5">
        <Badge
          variant="outline"
          className="h-5 border-white/[0.08] px-1.5 text-[10px] text-zinc-300"
        >
          {lead.equipment}
        </Badge>
        {lead.value !== undefined && lead.value > 0 && (
          <span className="ml-auto flex items-center gap-0.5 text-[10px] text-emerald-400">
            <DollarSign size={10} />
            {formatCurrency(lead.value)}
          </span>
        )}
      </div>

      {/* ── Tags + Time in stage ───────────────────────── */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {lead.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="max-w-[60px] truncate rounded-full bg-white/[0.06] px-1.5 py-[1px] text-[10px] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-0.5 text-[10px] text-zinc-500">
          <Clock size={10} />
          {formatRelativeTime(lead.createdAt)}
        </span>
      </div>
    </motion.div>
  );
}
