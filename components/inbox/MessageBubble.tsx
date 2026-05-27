"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Zap, Info } from "lucide-react";
import type { Message } from "@/lib/types";
import { formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

// ─── Props ──────────────────────────────────────────────────

interface MessageBubbleProps {
  message: Message;
}

// ─── MessageBubble ──────────────────────────────────────────

export function MessageBubble({ message }: MessageBubbleProps) {
  const { type, content, timestamp } = message;

  // ── AI message: pulsing dots ────────────────────────────
  if (type === "ai") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-2 px-4"
      >
        <span className="mt-0.5 text-sm">🤖</span>
        <div className="flex items-center gap-1.5 rounded-2xl bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          <span>Analizando conversación</span>
          <span className="flex gap-0.5">
            <span className="typing-dot inline-block size-1 rounded-full bg-blue-400" />
            <span className="typing-dot inline-block size-1 rounded-full bg-blue-400" />
            <span className="typing-dot inline-block size-1 rounded-full bg-blue-400" />
          </span>
        </div>
      </motion.div>
    );
  }

  // ── System message: centered, italic ────────────────────
  if (type === "system") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center px-4"
      >
        <div className="flex items-center gap-1.5 text-xs italic text-zinc-500">
          <Info size={12} />
          <span>{content}</span>
          <span className="text-[10px] text-zinc-600">{formatTime(timestamp)}</span>
        </div>
      </motion.div>
    );
  }

  // ── Automation message: centered, zap icon, amber ───────
  if (type === "automation") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center px-4"
      >
        <div className="flex items-center gap-1.5 text-xs text-amber-500">
          <Zap size={12} />
          <span>{content}</span>
          <span className="text-[10px] text-amber-600">{formatTime(timestamp)}</span>
        </div>
      </motion.div>
    );
  }

  // ── Client message: left-aligned, dark glass ────────────
  if (type === "client") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-start px-4"
      >
        <div className="max-w-[75%] space-y-1">
          <div className="rounded-2xl bg-white/[0.06] px-4 py-2.5 text-sm leading-relaxed text-white">
            {content}
          </div>
          <p className="px-1 text-[10px] text-zinc-500">{formatTime(timestamp)}</p>
        </div>
      </motion.div>
    );
  }

  // ── Operator message: right-aligned, emerald gradient ───
  if (type === "operator") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-end px-4"
      >
        <div className="max-w-[75%] space-y-1">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm">
            {content}
          </div>
          <p className="px-1 text-right text-[10px] text-zinc-500">
            {formatTime(timestamp)}
          </p>
        </div>
      </motion.div>
    );
  }

  return null;
}
