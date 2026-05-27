"use client";

import * as React from "react";
import { use, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Wrench,
  AlertTriangle,
  FileText,
  Clock,
  History,
  User,
  UserPlus,
  MessageSquare,
  Zap,
  CheckCircle2,
  XCircle,
  Clock3,
  Send,
} from "lucide-react";
import { useMockData } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { LeadProfile } from "@/components/lead-detail/LeadProfile";
import { ActivityTimeline } from "@/components/lead-detail/ActivityTimeline";
import { LeadDetailSkeleton } from "@/components/lead-detail/LeadDetailSkeleton";
import { cn } from "@/lib/utils";
import { formatRelativeTime, formatPhone, formatDate } from "@/lib/utils";
import {
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  STAGE_LABELS,
  PIPELINE_STAGES,
  type Priority,
} from "@/lib/types";
import type { PipelineStage, Budget } from "@/lib/types";
import { calculatePriority } from "@/lib/priority-rules";

// ─── Props ─────────────────────────────────────────────────

interface LeadDetailPageProps {
  params: Promise<{ id: string }>;
}

// ─── Budget helpers ────────────────────────────────────────

const BUDGET_STATUS: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  sent: { label: "Enviado", color: "text-blue-400", icon: <Send size={14} /> },
  approved: { label: "Aprobado", color: "text-emerald-400", icon: <CheckCircle2 size={14} /> },
  rejected: { label: "Rechazado", color: "text-red-400", icon: <XCircle size={14} /> },
  expired: { label: "Vencido", color: "text-zinc-500", icon: <Clock3 size={14} /> },
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
}

// ─── Generate mock stage history ───────────────────────────

function generateStageHistory(currentStage: PipelineStage, createdAt: Date) {
  const stages: { stage: PipelineStage; date: Date }[] = [];
  const currentIndex = PIPELINE_STAGES.indexOf(currentStage);

  for (let i = 0; i <= currentIndex; i++) {
    const date = new Date(createdAt);
    date.setDate(date.getDate() + i);
    stages.push({ stage: PIPELINE_STAGES[i], date });
  }

  return stages;
}

// ─── Lead Detail Page ───────────────────────────────────────

export default function LeadDetailPage({ params }: LeadDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { leads, messages, activities, loading, updateLeadPriority, recalculatePriority } = useMockData();

  // ── Find lead ──────────────────────────────────────────
  const lead = useMemo(
    () => leads.find((l) => l.id === id) ?? null,
    [leads, id]
  );

  // ── Stage history ──────────────────────────────────────
  const stageHistory = useMemo(
    () => (lead ? generateStageHistory(lead.pipelineStage, lead.createdAt) : []),
    [lead]
  );

  // ── Auto priority (for display) ────────────────────────
  const autoPriority = useMemo(
    () => (lead ? calculatePriority(lead) : null),
    [lead]
  );

  // ── Lead messages ──────────────────────────────────────
  const leadMessages = useMemo(
    () =>
      messages
        .filter((m) => m.leadId === id)
        .slice(-8)
        .reverse(),
    [messages, id]
  );

  // ── Loading state ──────────────────────────────────────
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <LeadDetailSkeleton />
      </motion.div>
    );
  }

  // ── Not found ──────────────────────────────────────────
  if (!lead) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center gap-4 py-24"
      >
        <div className="flex size-16 items-center justify-center rounded-full bg-white/[0.04]">
          <AlertTriangle size={28} className="text-zinc-600" />
        </div>
        <h2 className="text-lg font-semibold text-zinc-300">
          Lead no encontrado
        </h2>
        <p className="text-sm text-zinc-500">
          El lead que buscas no existe o fue eliminado.
        </p>
        <Button
          variant="secondary"
          onClick={() => router.push("/pipeline")}
          className="mt-2 bg-white/[0.06] text-zinc-300 hover:bg-white/[0.1]"
        >
          <ArrowLeft size={14} />
          Volver al Pipeline
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* ── Back button ────────────────────────────────── */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
      >
        <ArrowLeft size={15} />
        Volver
      </button>

      {/* ── Profile Header ─────────────────────────────── */}
      <LeadProfile lead={lead} />

      {/* ── Two column layout (60/40) ──────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[60%_40%]">
        {/* ════ LEFT COLUMN ══════════════════════════════ */}
        <div className="space-y-6">
          {/* ── Contact Info Card ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Información de Contacto
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
                <Phone size={15} className="text-emerald-400" />
                <div>
                  <p className="text-xs text-zinc-500">Teléfono</p>
                  <p className="text-sm text-zinc-200">
                    {formatPhone(lead.phone)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
                <Mail size={15} className="text-blue-400" />
                <div>
                  <p className="text-xs text-zinc-500">Email</p>
                  <p className="text-sm text-zinc-200">{lead.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
                <MapPin size={15} className="text-amber-400" />
                <div>
                  <p className="text-xs text-zinc-500">Ubicación</p>
                  <p className="text-sm text-zinc-200">{lead.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
                <Wrench size={15} className="text-violet-400" />
                <div>
                  <p className="text-xs text-zinc-500">Equipo</p>
                  <p className="text-sm text-zinc-200">{lead.equipment}</p>
                </div>
              </div>
            </div>
            {/* Problem */}
            <div className="mt-3 flex items-start gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
              <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs text-zinc-500">Problema</p>
                <p className="text-sm text-zinc-200">{lead.problem}</p>
              </div>
            </div>
          </motion.div>

          {/* ── Conversation History Card ────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-200">
                Conversación Reciente
              </h3>
              <MessageSquare size={14} className="text-zinc-600" />
            </div>
            <div className="space-y-3">
              {leadMessages.length === 0 ? (
                <p className="py-4 text-center text-sm text-zinc-500">
                  Sin mensajes
                </p>
              ) : (
                leadMessages.map((msg) => {
                  const isClient = msg.type === "client";
                  const isSystem = msg.type === "system" || msg.type === "automation";
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm",
                        isClient
                          ? "mr-8 bg-white/[0.06] text-zinc-200"
                          : isSystem
                            ? "mx-4 text-center text-xs italic text-zinc-500"
                            : "ml-8 bg-gradient-to-r from-emerald-600/30 to-emerald-700/20 text-zinc-100"
                      )}
                    >
                      {msg.type === "automation" && (
                        <Zap size={12} className="mr-1 inline text-amber-400" />
                      )}
                      {msg.content}
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>

          {/* ── Notes Card ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Notas
            </h3>
            <Textarea
              className="min-h-[100px] border-white/[0.08] bg-white/[0.03] text-sm text-zinc-300 placeholder:text-zinc-600"
              placeholder="Escribí una nota..."
              defaultValue={lead.notes}
            />
          </motion.div>

          {/* ── Presupuestos Card ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-200">
                Presupuestos
              </h3>
              {lead.budgets && lead.budgets.length > 1 && (
                <span className="text-xs text-zinc-500">
                  {lead.budgets.length} opciones
                </span>
              )}
            </div>
            {lead.budgets && lead.budgets.length > 0 ? (
              <div className="space-y-3">
                {lead.budgets.map((budget) => {
                  const statusConfig = BUDGET_STATUS[budget.status] ?? BUDGET_STATUS.sent;
                  return (
                    <div
                      key={budget.id}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-4 transition-colors hover:border-white/[0.1]"
                    >
                      {/* Budget header */}
                      <div className="mb-3 flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-zinc-200">
                            {budget.description}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-500">
                            {formatDate(budget.createdAt)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-zinc-100">
                            {formatCurrency(budget.amount)}
                          </span>
                          <span className={cn("flex items-center gap-1 text-xs font-medium", statusConfig.color)}>
                            {statusConfig.icon}
                            {statusConfig.label}
                          </span>
                        </div>
                      </div>

                      {/* Line items */}
                      <div className="space-y-1.5">
                        {budget.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="text-zinc-400">
                              {item.quantity > 1
                                ? `${item.description} x${item.quantity}`
                                : item.description}
                            </span>
                            <span className="text-zinc-500">
                              {formatCurrency(item.amount * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Total row */}
                      <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2 text-xs font-medium">
                        <span className="text-zinc-500">Total</span>
                        <span className="text-zinc-200">{formatCurrency(budget.amount)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-8">
                <div className="flex size-12 items-center justify-center rounded-full bg-white/[0.04]">
                  <FileText size={20} className="text-zinc-600" />
                </div>
                <p className="text-sm font-medium text-zinc-500">
                  Sin presupuestos registrados
                </p>
                <p className="text-xs text-zinc-600">
                  Los presupuestos aparecerán aquí cuando se generen
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* ════ RIGHT COLUMN ═════════════════════════════ */}
        <div className="space-y-6">
          {/* ── Priority Card ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Prioridad
            </h3>
            <div className="space-y-4">
              {/* Current priority */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">Actual</span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                    PRIORITY_COLORS[lead.priority]
                  )}
                >
                  <AlertTriangle size={11} />
                  {PRIORITY_LABELS[lead.priority]}
                </span>
              </div>

              {/* Auto vs Manual indicator */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">Asignación</span>
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  {lead.priorityOverridden ? (
                    <>
                      <UserPlus size={12} className="text-amber-400" />
                      Manual
                    </>
                  ) : (
                    <>
                      <Zap size={12} className="text-emerald-400" />
                      Automática
                    </>
                  )}
                </span>
              </div>

              {/* Auto reason */}
              {autoPriority && !lead.priorityOverridden && (
                <div className="flex items-start gap-1.5 text-xs text-zinc-500">
                  <span className="mt-0.5 shrink-0">ℹ️</span>
                  <span>{autoPriority.reason}</span>
                </div>
              )}

              {/* Change buttons */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                  Cambiar a
                </p>
                <div className="flex gap-1.5">
                  {(["urgent", "high", "medium", "low"] as Priority[]).map(
                    (p) => {
                      const isActive = lead.priority === p;
                      return (
                        <button
                          key={p}
                          onClick={() => {
                            if (!isActive) updateLeadPriority(lead.id, p);
                          }}
                          className={cn(
                            "flex-1 rounded-lg px-2 py-1.5 text-center text-[10px] font-medium transition-all",
                            isActive
                              ? cn(
                                  "ring-1",
                                  p === "urgent"
                                    ? "bg-red-500/15 text-red-400 ring-red-500/30"
                                    : p === "high"
                                      ? "bg-amber-500/15 text-amber-400 ring-amber-500/30"
                                      : p === "medium"
                                        ? "bg-blue-500/15 text-blue-400 ring-blue-500/30"
                                        : "bg-zinc-500/15 text-zinc-400 ring-zinc-500/30"
                                )
                              : "bg-white/[0.03] text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-300"
                          )}
                        >
                          {PRIORITY_LABELS[p]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Recalcular button (only if overridden) */}
              {lead.priorityOverridden && (
                <button
                  onClick={() => recalculatePriority(lead.id)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-300"
                >
                  <Zap size={12} />
                  Recalcular prioridad automática
                </button>
              )}
            </div>
          </motion.div>

          {/* ── Activity Timeline Card ──────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-200">
                Actividad Reciente
              </h3>
              <MessageSquare size={14} className="text-zinc-600" />
            </div>
            <ActivityTimeline activities={activities} leadId={lead.id} />
          </motion.div>

          {/* ── Stage History Card ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-200">
                Historial de Estados
              </h3>
              <History size={14} className="text-zinc-600" />
            </div>
            <div className="relative space-y-0 pl-5">
              {/* Timeline line */}
              <div className="absolute left-[7px] top-1.5 h-[calc(100%-12px)] w-px bg-white/[0.06]" />
              {stageHistory.map((item, index) => {
                const isCurrent = item.stage === lead.pipelineStage;
                return (
                  <div
                    key={item.stage}
                    className="relative flex items-start gap-3 pb-4 last:pb-0"
                  >
                    {/* Dot */}
                    <div
                      className={cn(
                        "absolute left-[-13px] top-1.5 z-10 size-[14px] rounded-full ring-4 ring-[#0a0a0f]",
                        isCurrent
                          ? "bg-emerald-500"
                          : "bg-white/[0.08]"
                      )}
                    />
                    <div className="ml-3 min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-sm",
                          isCurrent
                            ? "font-medium text-emerald-300"
                            : "text-zinc-400"
                        )}
                      >
                        {STAGE_LABELS[item.stage] ?? item.stage}
                      </p>
                      <p className="text-xs text-zinc-600">
                        {formatDate(item.date)}
                      </p>
                    </div>
                    {isCurrent && (
                      <Badge
                        variant="secondary"
                        className="bg-emerald-500/10 text-xs text-emerald-400"
                      >
                        Actual
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ── Tech Assigned Card ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Técnico Asignado
            </h3>
            {lead.assignedTech ? (
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-violet-500/15">
                  <User size={18} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {lead.assignedTech}
                  </p>
                  <p className="text-xs text-zinc-500">Técnico asignado</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-6">
                <div className="flex size-12 items-center justify-center rounded-full bg-white/[0.04]">
                  <User size={20} className="text-zinc-600" />
                </div>
                <p className="text-sm text-zinc-500">Sin asignar</p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="gap-1.5 bg-white/[0.06] text-zinc-300 hover:bg-white/[0.1]"
                >
                  <UserPlus size={14} />
                  Asignar técnico
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
