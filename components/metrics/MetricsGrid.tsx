"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  MessageSquare,
  DollarSign,
  TrendingDown,
  Minus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metric } from "@/lib/types";

// ─── Icon mapping ──────────────────────────────────────────

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  Clock: <Clock size={20} />,
  CheckCircle2: <CheckCircle2 size={20} />,
  MessageSquare: <MessageSquare size={20} />,
  DollarSign: <DollarSign size={20} />,
};

// ─── Metric card color config ──────────────────────────────

interface MetricCardConfig {
  iconBg: string;
  iconColor: string;
  accent: string;
}

const cardConfigs: Record<string, MetricCardConfig> = {
  "Leads Activos": {
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    accent: "emerald",
  },
  "Tasa de Conversión": {
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    accent: "blue",
  },
  "Tiempo Promedio": {
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    accent: "amber",
  },
  "Presupuestos Aprobados": {
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
    accent: "green",
  },
  "Consultas Hoy": {
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
    accent: "purple",
  },
  "Ingreso Potencial": {
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    accent: "emerald",
  },
};

// ─── Animated Counter ───────────────────────────────────────

function AnimatedNumber({
  value,
  duration = 1200,
}: {
  value: number;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const startTime = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;

    const animate = (timestamp: number) => {
      if (startTime.current === null) {
        startTime.current = timestamp;
      }

      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));

      if (progress < 1) {
        raf.current = requestAnimationFrame(animate);
      }
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [value, duration]);

  return <span>{display.toLocaleString("es-AR")}</span>;
}

// ─── Props ─────────────────────────────────────────────────

interface MetricsGridProps {
  metrics: Metric[];
}

// ─── MetricsGrid ────────────────────────────────────────────

export function MetricsGrid({ metrics }: MetricsGridProps) {
  // Select only the metrics we want to display, in the right order
  const orderedLabels = [
    "Leads Activos",
    "Tasa de Conversión",
    "Tiempo Promedio",
    "Presupuestos Aprobados",
    "Consultas Hoy",
    "Ingreso Potencial",
  ];

  const displayMetrics = orderedLabels
    .map((label) => metrics.find((m) => m.label === label))
    .filter(Boolean) as Metric[];

  if (displayMetrics.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {displayMetrics.map((metric, index) => {
        const config = cardConfigs[metric.label] ?? {
          iconBg: "bg-white/[0.04]",
          iconColor: "text-zinc-400",
          accent: "zinc",
        };

        const icon = iconMap[metric.icon] ?? (
          <TrendingUp size={20} />
        );

        const isNumeric = typeof metric.value === "number";

        const TrendIcon =
          metric.trend === "up"
            ? TrendingUp
            : metric.trend === "down"
              ? TrendingDown
              : Minus;

        const trendColor =
          metric.trend === "up"
            ? "text-emerald-400"
            : metric.trend === "down"
              ? "text-rose-400"
              : "text-zinc-500";

        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            whileHover={{
              scale: 1.03,
              transition: { duration: 0.2 },
            }}
            className="group/card relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.04] p-5 transition-all duration-200 hover:border-white/[0.12] hover:shadow-lg hover:shadow-black/20"
          >
            {/* Glass shine overlay */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
              <div className="absolute -inset-x-20 -top-20 h-40 w-[calc(100%+160px)] rotate-12 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
            </div>

            <div className="relative z-10 flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </p>
                <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {isNumeric ? (
                    <AnimatedNumber value={metric.value as number} />
                  ) : (
                    metric.value
                  )}
                </p>
              </div>

              {/* Icon */}
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg",
                  config.iconBg,
                  config.iconColor
                )}
              >
                {icon}
              </div>
            </div>

            {/* Trend */}
            <div className="relative z-10 mt-3 flex items-center gap-1.5">
              <TrendIcon size={14} className={cn(trendColor)} />
              <span className={cn("text-xs font-medium", trendColor)}>
                {metric.trendValue}
              </span>
              <span className="text-xs text-zinc-600">vs. ayer</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
