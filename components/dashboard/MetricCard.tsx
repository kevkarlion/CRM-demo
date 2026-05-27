"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Props ─────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string | number;
  trend: "up" | "down" | "stable";
  trendValue: string;
  icon: React.ReactNode;
  delay?: number;
}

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

// ─── MetricCard ─────────────────────────────────────────────

export function MetricCard({
  label,
  value,
  trend,
  trendValue,
  icon,
  delay = 0,
}: MetricCardProps) {
  const isNumeric = typeof value === "number";

  const TrendIcon =
    trend === "up"
      ? TrendingUp
      : trend === "down"
        ? TrendingDown
        : Minus;

  const trendColor =
    trend === "up"
      ? "text-emerald-400"
      : trend === "down"
        ? "text-rose-400"
        : "text-zinc-500";

  const iconBg =
    trend === "up"
      ? "bg-emerald-500/10 text-emerald-400"
      : trend === "down"
        ? "bg-rose-500/10 text-rose-400"
        : "bg-zinc-500/10 text-zinc-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{
        scale: 1.02,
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
            {label}
          </p>
          <p className="text-3xl font-bold tracking-tight text-white">
            {isNumeric ? (
              <AnimatedNumber value={value as number} />
            ) : (
              value
            )}
          </p>
        </div>

        {/* Icon */}
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-lg",
            iconBg
          )}
        >
          {icon}
        </div>
      </div>

      {/* Trend */}
      <div className="relative z-10 mt-3 flex items-center gap-1.5">
        <TrendIcon size={14} className={cn(trendColor)} />
        <span className={cn("text-xs font-medium", trendColor)}>
          {trendValue}
        </span>
        <span className="text-xs text-zinc-600">vs. ayer</span>
      </div>
    </motion.div>
  );
}
