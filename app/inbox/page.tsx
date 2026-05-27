"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMockData } from "@/hooks/use-mock-data";
import { ConversationSidebar } from "@/components/inbox/ConversationSidebar";
import { ChatPanel } from "@/components/inbox/ChatPanel";
import { LeadPanel } from "@/components/inbox/LeadPanel";
import { ConversationSkeleton } from "@/components/inbox/ConversationSkeleton";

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
      <div className="hidden w-[380px] shrink-0 md:block">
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

      {/* ── Mobile: show sidebar when no selection ────────── */}
      <div className="block flex-1 md:hidden">
        {selectedConversation ? (
          <div className="flex h-full flex-col">
            {/* Mobile back button */}
            <button
              onClick={() => setSelectedConversation(null)}
              className="mb-2 flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="rotate-180"
              >
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Volver
            </button>
            <ChatPanel
              conversation={selectedConv}
              messages={conversationMessages}
              onSendMessage={handleSendMessage}
            />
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

      {/* ── Center Panel: Chat ──────────────────────────────── */}
      <div className="hidden min-w-0 flex-1 md:block">
        <ChatPanel
          conversation={selectedConv}
          messages={conversationMessages}
          onSendMessage={handleSendMessage}
        />
      </div>

      {/* ── Right Panel: Lead Details ───────────────────────── */}
      <AnimatePresence>
        {selectedConversation && (
          <motion.div
            key="lead-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="hidden w-[360px] shrink-0 xl:block"
          >
            <LeadPanel
              lead={selectedLead}
              activities={activities}
              automations={automations}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
