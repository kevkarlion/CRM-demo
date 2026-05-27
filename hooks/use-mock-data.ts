"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import {
  mockLeads,
  mockConversations,
  mockMessages,
  mockActivities,
  mockMetrics,
  mockAutomations,
} from "@/lib/mock-data";
import { calculatePriority } from "@/lib/priority-rules";
import { generateId } from "@/lib/utils";
import type {
  Lead,
  Conversation,
  Message,
  Activity,
  Metric,
  Automation,
  Priority,
  PipelineStage,
  LeadStatus,
} from "@/lib/types";

// ─── Tipos ─────────────────────────────────────────────────

export interface UseMockDataReturn {
  // Datos directos
  leads: Lead[];
  conversations: Conversation[];
  messages: Message[];
  activities: Activity[];
  metrics: Metric[];
  automations: Automation[];

  // Estado de carga
  loading: boolean;

  // Búsqueda y filtros
  searchLeads: (query: string) => Lead[];
  searchConversations: (query: string) => Conversation[];
  filterConversationsByStatus: (
    status: "active" | "pending" | "urgent" | "closed" | "all"
  ) => Conversation[];
  filterLeadsByPriority: (priority: Priority | "all") => Lead[];
  filterLeadsByStage: (stage: PipelineStage | "all") => Lead[];
  filterLeadsByStatus: (status: LeadStatus | "all") => Lead[];

  // CRUD simulado
  addNoteToLead: (leadId: string, note: string) => void;
  updateLeadPriority: (leadId: string, priority: Priority) => void;
  recalculatePriority: (leadId: string) => void;
  updateLeadStage: (leadId: string, stage: PipelineStage) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  assignTech: (leadId: string, techName: string) => void;
  addMessage: (leadId: string, content: string, type: Message["type"]) => void;

  // Automatización
  toggleAutomation: (automationId: string) => void;
}

// ─── Hook ──────────────────────────────────────────────────

export function useMockData(): UseMockDataReturn {
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [metrics] = useState<Metric[]>(mockMetrics);
  const [automations, setAutomations] = useState<Automation[]>(mockAutomations);

  // Simular carga de 800ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setLeads(mockLeads);
      setConversations(mockConversations);
      setMessages(mockMessages);
      setActivities(mockActivities);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // ─── Búsqueda ──────────────────────────────────────────

  const searchLeads = useCallback(
    (query: string): Lead[] => {
      if (!query.trim()) return leads;
      const q = query.toLowerCase();
      return leads.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.equipment.toLowerCase().includes(q) ||
          l.problem.toLowerCase().includes(q)
      );
    },
    [leads]
  );

  const searchConversations = useCallback(
    (query: string): Conversation[] => {
      if (!query.trim()) return conversations;
      const q = query.toLowerCase();
      return conversations.filter(
        (c) =>
          c.leadName.toLowerCase().includes(q) ||
          c.lastMessage.toLowerCase().includes(q)
      );
    },
    [conversations]
  );

  const filterConversationsByStatus = useCallback(
    (status: "active" | "pending" | "urgent" | "closed" | "all"): Conversation[] => {
      if (status === "all") return conversations;
      return conversations.filter((c) => c.status === status);
    },
    [conversations]
  );

  const filterLeadsByPriority = useCallback(
    (priority: Priority | "all"): Lead[] => {
      if (priority === "all") return leads;
      return leads.filter((l) => l.priority === priority);
    },
    [leads]
  );

  const filterLeadsByStage = useCallback(
    (stage: PipelineStage | "all"): Lead[] => {
      if (stage === "all") return leads;
      return leads.filter((l) => l.pipelineStage === stage);
    },
    [leads]
  );

  const filterLeadsByStatus = useCallback(
    (status: LeadStatus | "all"): Lead[] => {
      if (status === "all") return leads;
      return leads.filter((l) => l.status === status);
    },
    [leads]
  );

  // ─── CRUD ──────────────────────────────────────────────

  const addNoteToLead = useCallback((leadId: string, note: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, notes: l.notes + "\n" + note } : l))
    );
    setActivities((prev) => [
      {
        id: generateId(),
        type: "note-added",
        description: "Nota agregada",
        leadName: leads.find((l) => l.id === leadId)?.name ?? "Desconocido",
        leadId,
        timestamp: new Date(),
      },
      ...prev,
    ]);
  }, [leads]);

  const updateLeadPriority = useCallback((leadId: string, priority: Priority) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId ? { ...l, priority, priorityOverridden: true } : l
      )
    );
  }, []);

  const recalculatePriority = useCallback((leadId: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== leadId) return l;
        const result = calculatePriority(l);
        return { ...l, priority: result.priority, priorityOverridden: false };
      })
    );
  }, []);

  const updateLeadStage = useCallback((leadId: string, stage: PipelineStage) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, pipelineStage: stage } : l))
    );
    setConversations((prev) =>
      prev.map((c) => (c.leadId === leadId ? { ...c, stage } : c))
    );
  }, []);

  const updateLeadStatus = useCallback((leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status } : l))
    );
  }, []);

  const assignTech = useCallback((leadId: string, techName: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, assignedTech: techName } : l))
    );
    setActivities((prev) => [
      {
        id: generateId(),
        type: "tech-assigned",
        description: `Técnico asignado: ${techName}`,
        leadName: leads.find((l) => l.id === leadId)?.name ?? "Desconocido",
        leadId,
        timestamp: new Date(),
      },
      ...prev,
    ]);
  }, [leads]);

  const addMessage = useCallback(
    (leadId: string, content: string, type: Message["type"]) => {
      const newMsg: Message = {
        id: generateId(),
        leadId,
        content,
        type,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newMsg]);

      setConversations((prev) =>
        prev.map((c) =>
          c.leadId === leadId
            ? {
                ...c,
                lastMessage: content,
                lastMessageTime: new Date(),
                lastMessageType: type,
                unread: type === "client" ? c.unread + 1 : c.unread,
                messages: [...(c.messages ?? []), newMsg],
              }
            : c
        )
      );
    },
    []
  );

  const toggleAutomation = useCallback((automationId: string) => {
    setAutomations((prev) =>
      prev.map((a) =>
        a.id === automationId ? { ...a, active: !a.active } : a
      )
    );
  }, []);

  // Memoizar valores estables para dependencias evitando re-renders
  const stableLeads = useMemo(() => leads, [leads]);
  const stableConversations = useMemo(() => conversations, [conversations]);

  return {
    leads: stableLeads,
    conversations: stableConversations,
    messages,
    activities,
    metrics,
    automations,
    loading,
    searchLeads,
    searchConversations,
    filterConversationsByStatus,
    filterLeadsByPriority,
    filterLeadsByStage,
    filterLeadsByStatus,
    addNoteToLead,
    updateLeadPriority,
    recalculatePriority,
    updateLeadStage,
    updateLeadStatus,
    assignTech,
    addMessage,
    toggleAutomation,
  };
}
