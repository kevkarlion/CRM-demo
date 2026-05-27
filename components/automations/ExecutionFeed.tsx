"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Activity, Zap } from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────

export interface Execution {
  id: string;
  automationName: string;
  automationId: string;
  timestamp: Date;
  status: "success" | "triggered";
}

interface ExecutionFeedProps {
  executions: Execution[];
}

// ─── Component ────────────────────────────────────────────

export function ExecutionFeed({ executions }: ExecutionFeedProps) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <Activity size={16} className="text-zinc-400" />
        <h3 className="text-sm font-semibold text-white">
          Ejecuciones Recientes
        </h3>
        {executions.length > 0 && (
          <span className="ml-auto text-[11px] text-zinc-600">
            {executions.length}
          </span>
        )}
      </div>

      {/* Content */}
      {executions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Zap size={32} className="mb-3 text-zinc-700" />
          <p className="text-sm text-zinc-500">
            No hay ejecuciones recientes
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            Las automatizaciones activas aparecerán aquí
          </p>
        </div>
      ) : (
        <ScrollArea className="h-[420px] pr-2">
          <AnimatePresence initial={false}>
            {executions.map((exec) => (
              <motion.div
                key={exec.id}
                initial={{ opacity: 0, x: -16, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="mb-2 overflow-hidden rounded-lg border border-white/[0.04] bg-white/[0.02] px-3 py-2.5 last:mb-0"
              >
                <div className="flex items-center gap-3">
                  {/* Status dot */}
                  <div
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      exec.status === "success"
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    )}
                  />

                  {/* Text */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-zinc-300">
                      {exec.automationName}
                    </p>
                    <p className="text-xs text-zinc-600">
                      {formatRelativeTime(exec.timestamp)}
                    </p>
                  </div>

                  {/* Status label */}
                  <span
                    className={cn(
                      "shrink-0 text-[10px] font-semibold uppercase tracking-wider",
                      exec.status === "success"
                        ? "text-emerald-500"
                        : "text-amber-500"
                    )}
                  >
                    {exec.status === "success" ? "Éxito" : "Disparado"}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </ScrollArea>
      )}
    </div>
  );
}
