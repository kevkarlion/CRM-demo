"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MapPin, ExternalLink, ArrowLeft } from "lucide-react";
import { useMockData } from "@/hooks/use-mock-data";
import { ConversationSidebar } from "@/components/inbox/ConversationSidebar";
import { ChatPanel } from "@/components/inbox/ChatPanel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ConversationSkeleton } from "@/components/inbox/ConversationSkeleton";
import {
  STAGE_LABELS,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from "@/lib/types";

// ─── Helpers ────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── Lead Info Bar (compact header) ───────────────────────

function LeadInfoBar({ lead, onBack }: { lead: NonNullable<ReturnType<typeof useMockData>["leads"][0]>; onBack?: () => void }) {
  return (
    <div className="flex shrink-0 items-center gap-4 rounded-xl bg-white/[0.02] px-5 py-3">
      {onBack && (
        <button
          onClick={onBack}
          className="flex size-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-300 md:hidden"
        >
          <ArrowLeft size={16} />
        </button>
      )}
      <Avatar className="size-10">
        <AvatarFallback className="bg-white/[0.06] text-sm font-medium text-zinc-300">
          {getInitials(lead.name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Link
            href={`/leads/${lead.id}`}
            className="truncate text-sm font-semibold text-white transition-colors hover:text-emerald-400"
          >
            {lead.name}
          </Link>
          <ExternalLink
            size={12}
            className="shrink-0 text-zinc-600"
          />
        </div>
        <p className="truncate text-xs text-zinc-500">{lead.equipment}</p>
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <Badge
          variant="outline"
          className={cn(
            "h-5 border px-2 text-[10px] font-medium",
            PRIORITY_COLORS[lead.priority]
          )}
        >
          {PRIORITY_LABELS[lead.priority]}
        </Badge>
        <Badge
          variant="secondary"
          className="h-5 bg-white/[0.04] px-2 text-[10px] font-medium text-zinc-300"
        >
          {STAGE_LABELS[lead.pipelineStage]}
        </Badge>
      </div>
      <div className="ml-auto hidden items-center gap-3 text-xs text-zinc-400 lg:flex">
        <span className="flex items-center gap-1.5">
          <Phone size={12} className="text-zinc-500" />
          {lead.phone}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={12} className="text-zinc-500" />
          {lead.location}
        </span>
      </div>
    </div>
  );
}

// ─── Inbox Page ─────────────────────────────────────────────

export default function InboxPage() {
  const {
    conversations,
    messages,
    leads,
    activities,
    automations,
    loading,
    searchConversations,
    filterConversationsByStatus,
    addMessage,
  } = useMockData();

  // ── Local state ──────────────────────────────────────────
  const [selectedConversation, setSelectedConversation] =
    React.useState<string | null>(null);
  const [filterTab, setFilterTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  // ── Derived data ─────────────────────────────────────────
  const filteredByStatus = React.useMemo(
    () =>
      filterConversationsByStatus(
        filterTab as "all" | "active" | "pending" | "urgent" | "closed"
      ),
    [filterConversationsByStatus, filterTab]
  );

  const displayedConversations = React.useMemo(() => {
    if (!searchQuery.trim()) return filteredByStatus;
    return searchConversations(searchQuery);
  }, [filteredByStatus, searchConversations, searchQuery]);

  const selectedConv = React.useMemo(
    () => conversations.find((c) => c.leadId === selectedConversation) ?? null,
    [conversations, selectedConversation]
  );

  const conversationMessages = React.useMemo(
    () => messages.filter((m) => m.leadId === selectedConversation),
    [messages, selectedConversation]
  );

  const selectedLead = React.useMemo(
    () => leads.find((l) => l.id === selectedConversation) ?? null,
    [leads, selectedConversation]
  );

  // ── Message handler ──────────────────────────────────────
  const handleSendMessage = React.useCallback(
    (content: string) => {
      if (!selectedConversation) return;
      addMessage(selectedConversation, content, "operator");
    },
    [selectedConversation, addMessage]
  );

  // ── Loading state ────────────────────────────────────────
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <ConversationSkeleton />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex h-[calc(100vh-8rem)] gap-4"
    >
      {/* ── Left Panel: Conversation Sidebar ─────────────── */}
      <div className="hidden w-[380px] shrink-0 md:flex md:flex-col md:overflow-hidden">
        <ConversationSidebar
          conversations={displayedConversations}
          selectedId={selectedConversation}
          onSelect={setSelectedConversation}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterTab={filterTab}
          onFilterChange={setFilterTab}
          loading={loading}
        />
      </div>

      {/* ── Mobile: show sidebar or chat ──────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden md:hidden">
        {selectedConversation ? (
          <div className="flex h-full flex-col gap-3">
            {selectedLead && (
              <LeadInfoBar
                lead={selectedLead}
                onBack={() => setSelectedConversation(null)}
              />
            )}
            <div className="min-h-0 flex-1">
              <ChatPanel
                conversation={selectedConv}
                messages={conversationMessages}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        ) : (
          <ConversationSidebar
            conversations={displayedConversations}
            selectedId={selectedConversation}
            onSelect={setSelectedConversation}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterTab={filterTab}
            onFilterChange={setFilterTab}
            loading={loading}
          />
        )}
      </div>

      {/* ── Main Area: Lead Bar + Chat (stacked) ────────────── */}
      <div className="hidden min-w-0 flex-1 md:flex md:flex-col md:gap-3">
        {selectedConversation && selectedLead ? (
          <>
            <LeadInfoBar lead={selectedLead} />
            <div className="min-h-0 flex-1">
              <ChatPanel
                conversation={selectedConv}
                messages={conversationMessages}
                onSendMessage={handleSendMessage}
              />
            </div>
          </>
        ) : (
          <ChatPanel
            conversation={selectedConv}
            messages={conversationMessages}
            onSendMessage={handleSendMessage}
          />
        )}
      </div>
    </motion.div>
  );
}
