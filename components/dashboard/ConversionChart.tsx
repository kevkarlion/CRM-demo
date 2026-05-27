"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import type { ChartDataPoint } from "@/lib/types";

// ─── Stage labels ──────────────────────────────────────────

const stageLabels: Record<string, string> = {
  "nueva-consulta": "Nva. Consulta",
  "esperando-info": "Esperando Info",
  calificado: "Calificado",
  "presupuesto-enviado": "Presup. Enviado",
  aprobado: "Aprobado",
  agendado: "Agendado",
  completado: "Completado",
};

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
        {payload[0].value} leads
      </p>
    </div>
  );
}

// ─── Props ──────────────────────────────────────────────────

interface ConversionChartProps {
  data: Record<string, number>;
  loading?: boolean;
}

// ─── ConversionChart ────────────────────────────────────────

export function ConversionChart({
  data,
  loading = false,
}: ConversionChartProps) {
  // Sort data by pipeline order
  const stageOrder = [
    "nueva-consulta",
    "esperando-info",
    "calificado",
    "presupuesto-enviado",
    "aprobado",
    "agendado",
    "completado",
  ];

  const chartData: ChartDataPoint[] = stageOrder
    .filter((stage) => stage in data)
    .map((stage) => ({
      name: stageLabels[stage] ?? stage,
      value: data[stage],
    }));

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-44 rounded-md bg-white/[0.04]" />
        <Skeleton className="h-[240px] w-full rounded-xl bg-white/[0.04]" />
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-6 text-sm font-semibold text-zinc-200">
        Embudo de Conversión
      </h3>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            barCategoryGap={8}
          >
            <defs>
              <linearGradient
                id="conversionBar"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0.9} />
              </linearGradient>
            </defs>

            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808098", fontSize: 11 }}
              allowDecimals={false}
            />

            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808098", fontSize: 11 }}
              width={110}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                fill: "rgba(255,255,255,0.03)",
              }}
            />

            <Bar
              dataKey="value"
              fill="url(#conversionBar)"
              radius={[0, 4, 4, 0]}
              maxBarSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
