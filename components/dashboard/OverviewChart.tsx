"use client";

import * as React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import type { ChartDataPoint } from "@/lib/types";

// ─── Custom Tooltip ─────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#12121a]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
      <p className="text-xs font-medium text-zinc-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-zinc-200">
        {payload[0].value}
      </p>
      <p className="text-xs text-zinc-500">consultas</p>
    </div>
  );
}

// ─── Props ──────────────────────────────────────────────────

interface OverviewChartProps {
  data: ChartDataPoint[];
  loading?: boolean;
}

// ─── OverviewChart ──────────────────────────────────────────

export function OverviewChart({
  data,
  loading = false,
}: OverviewChartProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-40 rounded-md bg-white/[0.04]" />
        <Skeleton className="h-[260px] w-full rounded-xl bg-white/[0.04]" />
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-6 text-sm font-semibold text-zinc-200">
        Consultas por Día
      </h3>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
          >
            <defs>
              <linearGradient id="overviewFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808098", fontSize: 11 }}
              dy={8}
              interval="preserveStartEnd"
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808098", fontSize: 11 }}
              dx={-4}
              allowDecimals={false}
            />

            <Tooltip content={<CustomTooltip />} cursor={false} />

            <Area
              type="monotone"
              dataKey="value"
              stroke="none"
              fill="url(#overviewFill)"
            />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                fill: "#10b981",
                stroke: "#0a0a0f",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
