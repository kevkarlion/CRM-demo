"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Users, MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { useMockData } from "@/hooks/use-mock-data";
import { mockChartData30d, mockPipelineData } from "@/lib/mock-data";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { OverviewChart } from "@/components/dashboard/OverviewChart";
import { ConversionChart } from "@/components/dashboard/ConversionChart";
import { UrgencyList } from "@/components/dashboard/UrgencyList";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

// ─── Dashboard Page ─────────────────────────────────────────

export default function DashboardPage() {
  const { leads, conversations, activities, loading } = useMockData();

  // ── Derived metrics ──────────────────────────────────────

  const activeLeads = leads.filter((l) => l.status === "active").length;
  const inConversation = conversations.filter(
    (c) => c.status === "active" || c.status === "urgent"
  ).length;
  const completedToday = leads.filter(
    (l) => l.pipelineStage === "completado"
  ).length;
  const avgResponseTime = "4.2 min";

  // ── Loading state ────────────────────────────────────────

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <DashboardSkeleton />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* ── Metrics Grid ────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Leads Activos"
          value={activeLeads}
          trend="up"
          trendValue="+12%"
          icon={<Users size={18} />}
          delay={0}
        />

        <MetricCard
          label="En Conversación"
          value={inConversation}
          trend="down"
          trendValue="-5%"
          icon={<MessageSquare size={18} />}
          delay={0.1}
        />

        <MetricCard
          label="Completados Hoy"
          value={completedToday}
          trend="up"
          trendValue="+2"
          icon={<CheckCircle2 size={18} />}
          delay={0.2}
        />

        <MetricCard
          label="Tiempo Promedio"
          value={avgResponseTime}
          trend="down"
          trendValue="-18%"
          icon={<Clock size={18} />}
          delay={0.3}
        />
      </div>

      {/* ── Main Content (60/40) ────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[60%_40%]">
        {/* Overview Chart */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <OverviewChart data={mockChartData30d} />
        </div>

        {/* Activity Feed */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <ActivityFeed activities={activities} />
        </div>
      </div>

      {/* ── Second Row (50/50) ──────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Conversion Chart */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <ConversionChart data={mockPipelineData} />
        </div>

        {/* Urgency List */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.04] p-5">
          <UrgencyList leads={leads} />
        </div>
      </div>
    </motion.div>
  );
}
