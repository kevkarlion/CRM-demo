"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/utils";
import type { Conversation } from "@/lib/types";
import { PRIORITY_LABELS, PRIORITY_COLORS } from "@/lib/types";

// ─── Constants ──────────────────────────────────────────────

const FILTER_TABS = [
  { value: "all", label: "Todas" },
  { value: "active", label: "Activas" },
  { value: "pending", label: "Pendientes" },
  { value: "urgent", label: "Urgentes" },
  { value: "closed", label: "Cerradas" },
] as const;

const PRIORITY_BORDER: Record<string, string> = {
  urgent: "border-l-red-500",
  high: "border-l-amber-500",
  medium: "border-l-blue-500",
  low: "border-l-zinc-500",
};

const STATUS_LABELS: Record<string, string> = {
  active: "Activa",
  pending: "Pendiente",
  urgent: "Urgente",
  closed: "Cerrada",
};

// ─── Props ──────────────────────────────────────────────────

interface ConversationSidebarProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (leadId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterTab: string;
  onFilterChange: (tab: string) => void;
  loading: boolean;
}

// ─── Helpers ────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── ConversationSidebar ────────────────────────────────────

export function ConversationSidebar({
  conversations,
  selectedId,
  onSelect,
  searchQuery,
  onSearchChange,
  filterTab,
  onFilterChange,
}: ConversationSidebarProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
      {/* ── Search ────────────────────────────────────────── */}
      <div className="shrink-0 border-b border-white/[0.06] p-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <Input
            placeholder="Buscar conversaciones..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-9 rounded-lg bg-white/[0.04] pl-9 text-sm placeholder:text-zinc-500"
          />
        </div>
      </div>

      {/* ── Filter Tabs ───────────────────────────────────── */}
      <div className="shrink-0 border-b border-white/[0.06] px-3 py-2">
        <Tabs value={filterTab} onValueChange={(val) => onFilterChange(val)}>
          <TabsList variant="line" className="w-full gap-0.5">
            {FILTER_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex-1 px-1 text-[11px] font-medium"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* ── Conversation list ─────────────────────────────── */}
      <ScrollArea className="min-h-0 flex-1">
        <AnimatePresence mode="popLayout">
          {conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-sm text-zinc-500">
              <Search size={24} className="mb-2 opacity-40" />
              <p>No se encontraron conversaciones</p>
            </div>
          ) : (
            <div className="space-y-0.5 p-1.5">
              {conversations.map((conv) => {
                const isSelected = conv.leadId === selectedId;
                const isUnread = conv.unread > 0;

                return (
                  <motion.button
                    key={conv.leadId}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => onSelect(conv.leadId)}
                    className={cn(
                      "relative flex w-full items-start gap-3 rounded-lg border-l-2 px-3 py-3 text-left transition-all",
                      PRIORITY_BORDER[conv.priority] ?? "border-l-transparent",
                      isSelected
                        ? "bg-emerald-500/10"
                        : "hover:bg-white/[0.03]",
                      "cursor-pointer"
                    )}
                  >
                    {/* Avatar */}
                    <Avatar className="mt-0.5 size-10 shrink-0">
                      <AvatarFallback className="bg-white/[0.06] text-xs font-medium text-zinc-400">
                        {getInitials(conv.leadName)}
                      </AvatarFallback>
                    </Avatar>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "truncate text-sm",
                            isUnread
                              ? "font-semibold text-white"
                              : "font-medium text-zinc-200"
                          )}
                        >
                          {conv.leadName}
                        </span>
                        <span className="shrink-0 text-[10px] text-zinc-500">
                          {formatRelativeTime(conv.lastMessageTime)}
                        </span>
                      </div>

                      <p className="mt-0.5 truncate text-xs text-zinc-400">
                        {conv.lastMessage}
                      </p>

                      {/* Bottom row: status + badges */}
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {/* Status label */}
                        <span
                          className={cn(
                            "text-[10px]",
                            conv.status === "urgent"
                              ? "text-red-400"
                              : conv.status === "active"
                                ? "text-emerald-400"
                                : "text-zinc-500"
                          )}
                        >
                          {STATUS_LABELS[conv.status] ?? conv.status}
                        </span>

                        {/* Priority badge */}
                        <Badge
                          variant="outline"
                          className={cn(
                            "h-4 border px-1.5 text-[9px] font-medium",
                            PRIORITY_COLORS[conv.priority]
                          )}
                        >
                          {PRIORITY_LABELS[conv.priority]}
                        </Badge>

                        {/* Unread badge */}
                        {isUnread && (
                          <Badge className="h-4 bg-emerald-500 px-1.5 text-[9px] font-bold text-white">
                            {conv.unread}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Unread dot */}
                    {isUnread && (
                      <span className="absolute right-3 top-3 size-2 rounded-full bg-emerald-500" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </ScrollArea>
    </div>
  );
}
