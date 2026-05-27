"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Zap } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatRelativeTime, formatDate } from "@/lib/utils";
import type { Conversation, Message, Priority } from "@/lib/types";
import { STAGE_LABELS, PRIORITY_LABELS, PRIORITY_COLORS } from "@/lib/types";
import { MessageBubble } from "./MessageBubble";

// ─── Constants ──────────────────────────────────────────────

const QUICK_ACTIONS = [
  { label: "Enviar presupuesto", action: "budget" },
  { label: "Asignar técnico", action: "assign" },
  { label: "Marcar como urgente", action: "urgent" },
];

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  active: { label: "Activa", className: "text-emerald-400" },
  pending: { label: "Pendiente", className: "text-amber-400" },
  urgent: { label: "Urgente", className: "text-red-400" },
  closed: { label: "Cerrada", className: "text-zinc-500" },
};

// ─── Props ──────────────────────────────────────────────────

interface ChatPanelProps {
  conversation: Conversation | null;
  messages: Message[];
  onSendMessage: (content: string) => void;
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

function getDateLabel(date: Date): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const msgDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  if (msgDate.getTime() === today.getTime()) return "Hoy";
  if (msgDate.getTime() === yesterday.getTime()) return "Ayer";
  return formatDate(date);
}

function groupMessagesByDate(
  messages: Message[]
): { date: string; messages: Message[] }[] {
  const groups: { date: string; messages: Message[] }[] = [];
  let currentLabel: string | null = null;

  for (const msg of messages) {
    const label = getDateLabel(msg.timestamp);
    if (label !== currentLabel) {
      currentLabel = label;
      groups.push({ date: label, messages: [msg] });
    } else {
      groups[groups.length - 1].messages.push(msg);
    }
  }

  return groups;
}

// ─── ChatPanel ──────────────────────────────────────────────

export function ChatPanel({
  conversation,
  messages,
  onSendMessage,
}: ChatPanelProps) {
  const [inputValue, setInputValue] = React.useState("");
  const [showAiIndicator, setShowAiIndicator] = React.useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  // ── AI indicator simulation ──────────────────────────────
  React.useEffect(() => {
    if (!conversation) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    const show = () => {
      setShowAiIndicator(true);
      const hideTimeout = setTimeout(() => setShowAiIndicator(false), 4000);
      timers.push(hideTimeout);
    };

    const scheduleNext = () => {
      const delay = 8000 + Math.random() * 12000; // 8-20s
      const timer = setTimeout(() => {
        show();
        const nextTimer = setTimeout(scheduleNext, 5000);
        timers.push(nextTimer);
      }, delay);
      timers.push(timer);
    };

    const initial = setTimeout(scheduleNext, 3000);
    timers.push(initial);

    return () => timers.forEach(clearTimeout);
  }, [conversation?.leadId]);

  // ── Auto-scroll to bottom on new messages ────────────────
  React.useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, showAiIndicator]);

  // ── Handlers ──────────────────────────────────────────────
  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    onSendMessage(text);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickAction = (action: string) => {
    const messages: Record<string, string> = {
      budget: "📋 Te enviamos el presupuesto por WhatsApp",
      assign: "👨‍🔧 Vamos a asignarte un técnico",
      urgent: "🚨 Marcado como urgente — prioridad asignada",
    };
    if (messages[action]) {
      onSendMessage(messages[action]);
    }
  };

  // ── Empty state ─────────────────────────────────────────
  if (!conversation) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04]">
        <div className="text-center text-zinc-500">
          <div className="mb-3 text-4xl">💬</div>
          <p className="text-sm">Seleccioná una conversación</p>
          <p className="mt-1 text-xs text-zinc-600">
            Elegí un chat del panel izquierdo para comenzar
          </p>
        </div>
      </div>
    );
  }

  const dateGroups = groupMessagesByDate(messages);
  const statusConfig = STATUS_CONFIG[conversation.status] ?? STATUS_CONFIG.active;

  return (
    <div className="flex h-full flex-col rounded-xl border border-white/[0.06] bg-white/[0.04]">
      {/* ── Header ────────────────────────────────────────── */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/[0.06] px-5 py-3.5">
        <div className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-sm font-medium text-zinc-300">
          {getInitials(conversation.leadName)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-semibold text-white">
              {conversation.leadName}
            </h3>
            <span
              className={cn(
                "shrink-0 text-[10px] font-medium",
                statusConfig.className
              )}
            >
              {statusConfig.label}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "h-4 border px-1.5 text-[9px] font-medium",
                PRIORITY_COLORS[conversation.priority]
              )}
            >
              {PRIORITY_LABELS[conversation.priority]}
            </Badge>
            <Badge
              variant="secondary"
              className="h-4 bg-white/[0.04] px-1.5 text-[9px] font-medium text-zinc-400"
            >
              {STAGE_LABELS[conversation.stage]}
            </Badge>
          </div>
        </div>
      </div>

      {/* ── Messages Area ────────────────────────────────── */}
      <ScrollArea className="flex-1">
        <div className="space-y-3 py-4">
          {dateGroups.map((group) => (
            <div key={group.date}>
              {/* Date separator */}
              <div className="flex justify-center px-4 pb-2 pt-1">
                <span className="rounded-full bg-white/[0.04] px-3 py-0.5 text-[10px] font-medium text-zinc-500">
                  {group.date}
                </span>
              </div>

              {/* Messages */}
              {group.messages.map((msg) => (
                <div key={msg.id} className="py-0.5">
                  <MessageBubble message={msg} />
                </div>
              ))}
            </div>
          ))}

          {/* AI indicator */}
          <AnimatePresence>
            {showAiIndicator && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <MessageBubble
                  message={{
                    id: "ai-indicator",
                    leadId: conversation.leadId,
                    content: "Analizando conversación",
                    type: "ai",
                    timestamp: new Date(),
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll anchor */}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* ── Quick actions ─────────────────────────────────── */}
      <div className="shrink-0 border-t border-white/[0.06] px-4 py-2">
        <div className="flex gap-2">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.action}
              onClick={() => handleQuickAction(action.action)}
              className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400 transition-colors hover:border-white/[0.12] hover:text-zinc-300"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Input Area ────────────────────────────────────── */}
      <div className="shrink-0 border-t border-white/[0.06] p-4">
        <div className="flex items-end gap-2">
          <div className="relative flex-1">
            <Input
              placeholder="Escribí un mensaje..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="h-10 rounded-xl bg-white/[0.04] pl-4 pr-10 text-sm placeholder:text-zinc-500"
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            size="icon"
            className="size-10 shrink-0 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 disabled:opacity-40"
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
