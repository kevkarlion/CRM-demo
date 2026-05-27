"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useMockData } from "@/hooks/use-mock-data";
import { useRealtime } from "@/features/realtime/realtime-provider";
import { AutomationCard } from "@/components/automations/AutomationCard";
import { ExecutionFeed } from "@/components/automations/ExecutionFeed";
import { AutomationsSkeleton } from "@/components/automations/AutomationsSkeleton";
import { generateId } from "@/lib/utils";
import type { Execution } from "@/components/automations/ExecutionFeed";

// ─── Page ──────────────────────────────────────────────────

export default function AutomationsPage() {
  const { automations, loading, toggleAutomation } = useMockData();
  const { subscribe } = useRealtime();

  const [executions, setExecutions] = React.useState<Execution[]>([]);
  const [executingId, setExecutingId] = React.useState<string | null>(null);

  // ── Simulación: ejecutar una automatización aleatoria cada 12s ──

  React.useEffect(() => {
    if (loading) return;

    const interval = setInterval(() => {
      const active = automations.filter((a) => a.active);
      if (active.length === 0) return;

      const pick = active[Math.floor(Math.random() * active.length)];

      // Trigger pulse animation
      setExecutingId(pick.id);

      // Add to execution feed
      setExecutions((prev) => {
        const exec: Execution = {
          id: generateId(),
          automationName: pick.name,
          automationId: pick.id,
          timestamp: new Date(),
          status: Math.random() > 0.15 ? "success" : "triggered",
        };
        return [exec, ...prev].slice(0, 50);
      });

      // Clear pulse after animation
      setTimeout(() => setExecutingId(null), 1500);
    }, 12000);

    return () => clearInterval(interval);
  }, [loading, automations]);

  // ── Escuchar eventos de automatización del sistema realtime ──

  React.useEffect(() => {
    const unsub = subscribe("automation-triggered", (event) => {
      const name = String(
        event.data.automationName ?? "Automatización"
      );
      setExecutions((prev) => {
        const exec: Execution = {
          id: generateId(),
          automationName: name,
          automationId: `ext-${event.id}`,
          timestamp: event.timestamp,
          status: "triggered",
        };
        return [exec, ...prev].slice(0, 50);
      });
    });

    return unsub;
  }, [subscribe]);

  // ── Loading state ──────────────────────────────────────

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <AutomationsSkeleton />
      </motion.div>
    );
  }

  const activeCount = automations.filter((a) => a.active).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* ── Header ──────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Automaciones</h1>
          <p className="text-sm text-zinc-400">
            Workflows inteligentes automatizados
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5">
          <Zap size={16} className="text-emerald-400" />
          <span className="text-xs font-medium text-emerald-400">
            {activeCount} activa{activeCount !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* ── Main layout: cards + feed ──────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Automation cards */}
        <div className="space-y-3">
          {automations.map((automation, i) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onToggle={toggleAutomation}
              isExecuting={executingId === automation.id}
              index={i}
            />
          ))}
        </div>

        {/* Execution feed */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <ExecutionFeed executions={executions} />
        </div>
      </div>
    </motion.div>
  );
}
