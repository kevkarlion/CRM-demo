"use client";

import * as React from "react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { useMockData } from "@/hooks/use-mock-data";
import { mockChartData30d, mockPipelineData } from "@/lib/mock-data";
import { MetricsGrid } from "@/components/metrics/MetricsGrid";
import { ChartsSection } from "@/components/metrics/ChartsSection";
import { MetricsSkeleton } from "@/components/metrics/MetricsSkeleton";

// ─── Lead priority distribution type ────────────────────────

interface PriorityDataPoint {
  name: string;
  value: number;
}

// ─── Metrics Page ───────────────────────────────────────────

export default function MetricsPage() {
  const { leads, metrics, loading } = useMockData();

  // ── Compute priority distribution ──────────────────────
  const priorityData: PriorityDataPoint[] = useMemo(() => {
    const counts: Record<string, number> = {
      urgent: 0,
      high: 0,
      medium: 0,
      low: 0,
    };

    leads.forEach((lead) => {
      if (lead.priority in counts) {
        counts[lead.priority]++;
      }
    });

    return [
      { name: "Urgente", value: counts.urgent },
      { name: "Alta", value: counts.high },
      { name: "Media", value: counts.medium },
      { name: "Baja", value: counts.low },
    ];
  }, [leads]);

  // ── Loading state ──────────────────────────────────────
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <MetricsSkeleton />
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
      {/* ── Header ──────────────────────────────────────── */}
      <div>
        <h1 className="text-xl font-semibold text-white">Métricas</h1>
        <p className="text-sm text-zinc-400">
          Analíticas y reportes del negocio
        </p>
      </div>

      {/* ── Metrics Grid ────────────────────────────────── */}
      <MetricsGrid metrics={metrics} />

      {/* ── Charts ──────────────────────────────────────── */}
      <ChartsSection
        lineData={mockChartData30d}
        barData={mockPipelineData}
        pieData={priorityData}
      />
    </motion.div>
  );
}
