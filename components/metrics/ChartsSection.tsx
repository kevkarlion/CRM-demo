"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import type { ChartDataPoint } from "@/lib/types";

// ─── Custom Tooltips ────────────────────────────────────────

function LineTooltip({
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

function BarTooltip({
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

function PieTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number; payload: { color?: string } }[];
}) {
  if (!active || !payload?.length) return null;

  const data = payload[0];
  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#12121a]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <div
          className="size-2.5 rounded-full"
          style={{ backgroundColor: data.payload.color ?? "#808098" }}
        />
        <p className="text-xs font-medium text-zinc-400">{data.name}</p>
      </div>
      <p className="mt-1 text-lg font-bold text-zinc-200">{data.value} leads</p>
    </div>
  );
}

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

// ─── Pie chart colors ──────────────────────────────────────

const PIE_COLORS: Record<string, string> = {
  urgente: "#f04438",
  alta: "#f59e0b",
  media: "#3b82f6",
  baja: "#808098",
};

// ─── Props ─────────────────────────────────────────────────

interface ChartsSectionProps {
  lineData: ChartDataPoint[];
  barData: Record<string, number>;
  pieData: { name: string; value: number }[];
  loading?: boolean;
}

// ─── ChartsSection ─────────────────────────────────────────

export function ChartsSection({
  lineData,
  barData,
  pieData,
  loading = false,
}: ChartsSectionProps) {
  // Transform bar data
  const stageOrder = [
    "nueva-consulta",
    "esperando-info",
    "calificado",
    "presupuesto-enviado",
    "aprobado",
    "agendado",
    "completado",
  ];

  const barChartData: ChartDataPoint[] = stageOrder
    .filter((stage) => stage in barData)
    .map((stage) => ({
      name: stageLabels[stage] ?? stage,
      value: barData[stage],
    }));

  // Pie data with colors
  const pieChartData = pieData.map((d) => ({
    ...d,
    color: PIE_COLORS[d.name.toLowerCase() as keyof typeof PIE_COLORS] ?? "#808098",
  }));

  // ── Loading state ──────────────────────────────────────

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
          >
            <Skeleton className="mb-6 h-4 w-36 rounded-md bg-white/[0.06]" />
            <Skeleton className="h-[260px] w-full rounded-lg bg-white/[0.06]" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {/* ── Line Chart: Consultas por Día ───────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
      >
        <h3 className="mb-6 text-sm font-semibold text-zinc-200">
          Consultas por Día
        </h3>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={lineData}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="metricsLineFill" x1="0" y1="0" x2="0" y2="1">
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

              <Tooltip content={<LineTooltip />} cursor={false} />

              <Area
                type="monotone"
                dataKey="value"
                stroke="none"
                fill="url(#metricsLineFill)"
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
      </motion.div>

      {/* ── Bar Chart: Conversión por Etapa ─────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
      >
        <h3 className="mb-6 text-sm font-semibold text-zinc-200">
          Conversión por Etapa
        </h3>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barChartData}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              barCategoryGap={6}
            >
              <defs>
                <linearGradient
                  id="metricsBarFill"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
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
                width={115}
              />

              <Tooltip
                content={<BarTooltip />}
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
              />

              <Bar
                dataKey="value"
                fill="url(#metricsBarFill)"
                radius={[0, 4, 4, 0]}
                maxBarSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* ── Pie Chart: Distribución por Prioridad ──────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5"
      >
        <h3 className="mb-6 text-sm font-semibold text-zinc-200">
          Distribución por Prioridad
        </h3>
        <div className="flex h-[260px] w-full items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {pieChartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth={2}
                  />
                ))}
              </Pie>

              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          {pieChartData.map((entry) => (
            <div key={entry.name} className="flex items-center gap-1.5">
              <div
                className="size-2.5 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-xs text-zinc-500">{entry.name}</span>
              <span className="text-xs font-medium text-zinc-300">
                {entry.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
