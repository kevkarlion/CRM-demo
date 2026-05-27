"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useMockData } from "@/hooks/use-mock-data";
import { PipelineBoard } from "@/components/pipeline/PipelineBoard";
import { PipelineSkeleton } from "@/components/pipeline/PipelineSkeleton";

// ─── Pipeline Page ──────────────────────────────────────────

export default function PipelinePage() {
  const { loading } = useMockData();
  const [autoMoveCount, setAutoMoveCount] = React.useState(0);

  const handleAutoMovement = React.useCallback(() => {
    setAutoMoveCount((c) => c + 1);
  }, []);

  // ── Loading state ────────────────────────────────────────

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <PipelineSkeleton />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* ── Header ──────────────────────────────────────── */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Pipeline</h1>
          <p className="text-sm text-zinc-400">
            Gestión visual de oportunidades
          </p>
        </div>

        {autoMoveCount > 0 && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400"
          >
            <ArrowRight size={12} />
            {autoMoveCount} movimiento{autoMoveCount !== 1 ? "s" : ""} automático
            {autoMoveCount !== 1 ? "s" : ""} hoy
          </motion.span>
        )}
      </div>

      {/* ── Kanban Board ────────────────────────────────── */}
      <PipelineBoard onAutoMovement={handleAutoMovement} />
    </motion.div>
  );
}
