"use client";

import * as React from "react";
import { useMemo, useEffect, useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/hooks/use-mock-data";
import { PipelineColumn } from "./PipelineColumn";
import type { PipelineStage, Lead } from "@/lib/types";
import { PIPELINE_STAGES, STAGE_LABELS } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ─── Stage order for advancement ────────────────────────────

const STAGE_ORDER: PipelineStage[] = [...PIPELINE_STAGES];

function getNextStage(current: PipelineStage): PipelineStage | null {
  const idx = STAGE_ORDER.indexOf(current);
  if (idx === -1 || idx >= STAGE_ORDER.length - 1) return null;
  return STAGE_ORDER[idx + 1];
}

// ─── Props ─────────────────────────────────────────────────

interface PipelineBoardProps {
  onAutoMovement?: () => void;
}

// ─── Component ─────────────────────────────────────────────

export function PipelineBoard({ onAutoMovement }: PipelineBoardProps) {
  const router = useRouter();
  const { leads, updateLeadStage, loading } = useMockData();
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [flashingLeadId, setFlashingLeadId] = useState<string | null>(null);

  // Ref para acceder a leads actualizados sin reiniciar el intervalo
  const leadsRef = useRef(leads);
  leadsRef.current = leads;

  // ── Organizar leads por etapa ─────────────────────────
  const leadsByStage = useMemo(() => {
    const map: Record<PipelineStage, Lead[]> = {
      "nueva-consulta": [],
      "esperando-info": [],
      calificado: [],
      "presupuesto-enviado": [],
      aprobado: [],
      agendado: [],
      completado: [],
    };

    for (const lead of leads) {
      if (map[lead.pipelineStage]) {
        map[lead.pipelineStage].push(lead);
      }
    }

    return map;
  }, [leads]);

  // ── Auto-movement simulation ──────────────────────────
  useEffect(() => {
    if (loading) return;

    const interval = setInterval(() => {
      const currentLeads = leadsRef.current;
      const movableLeads = currentLeads.filter(
        (l) => l.pipelineStage !== "completado",
      );
      if (movableLeads.length === 0) return;

      const randomLead =
        movableLeads[Math.floor(Math.random() * movableLeads.length)];
      const nextStage = getNextStage(randomLead.pipelineStage);
      if (!nextStage) return;

      const leadId = randomLead.id;

      // Flash visual en la card
      setFlashingLeadId(leadId);
      setTimeout(() => setFlashingLeadId(null), 1200);

      // Avanzar etapa
      updateLeadStage(leadId, nextStage);

      // Notificar al padre para contador
      onAutoMovement?.();
    }, 15000);

    return () => clearInterval(interval);
  }, [loading, updateLeadStage, onAutoMovement]);

  // ── Scroll ref for mobile column nav ──────────────────
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedStage, setSelectedStage] = useState<string>("");

  const handleStageSelect = useCallback((stage: string | null) => {
    if (!stage) return;
    setSelectedStage(stage);
    // Scroll to the selected column
    if (scrollRef.current) {
      const column = scrollRef.current.querySelector(
        `[data-stage="${stage}"]`
      ) as HTMLElement | null;
      if (column) {
        column.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      }
    }
  }, []);

  // ── Handlers ──────────────────────────────────────────
  const handleLeadClick = useCallback((leadId: string) => {
    setSelectedLeadId((prev) => (prev === leadId ? null : leadId));
    // Navigate to lead detail on click
    router.push(`/leads/${leadId}`);
  }, [router]);

  return (
    <>
      {/* Stage selector — mobile only */}
      <div className="mb-3 md:hidden">
        <Select value={selectedStage} onValueChange={handleStageSelect}>
          <SelectTrigger className="w-full border-white/[0.06] bg-white/[0.04] text-sm text-zinc-300">
            <SelectValue placeholder="Ir a etapa..." />
          </SelectTrigger>
          <SelectContent>
            {PIPELINE_STAGES.map((stage) => (
              <SelectItem key={stage} value={stage}>
                {STAGE_LABELS[stage] ?? stage}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Kanban board */}
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_STAGES.map((stage) => (
          <PipelineColumn
            key={stage}
            stage={stage}
            leads={leadsByStage[stage]}
            selectedLeadId={selectedLeadId}
            flashingLeadId={flashingLeadId}
            onLeadClick={handleLeadClick}
          />
        ))}
      </div>
    </>
  );
}
