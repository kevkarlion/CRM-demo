// ============================================================
// ThermoCRM — Tipos y tipos de datos compartidos
// ============================================================

// ─── Prioridades ───────────────────────────────────────────
export type Priority = "low" | "medium" | "high" | "urgent";

// ─── Etapas del pipeline ───────────────────────────────────
export type PipelineStage =
  | "nueva-consulta"
  | "esperando-info"
  | "calificado"
  | "presupuesto-enviado"
  | "aprobado"
  | "agendado"
  | "completado";

// ─── Estados de lead ───────────────────────────────────────
export type LeadStatus = "active" | "pending" | "converted" | "lost";

// ─── Tipos de mensaje ──────────────────────────────────────
export type MessageType = "client" | "operator" | "system" | "automation" | "ai";

// ─── Automatización ────────────────────────────────────────
export type AutomationTrigger = "keyword" | "new-lead" | "time-delay" | "status-change";
export type AutomationAction =
  | "change-priority"
  | "move-pipeline"
  | "assign-tech"
  | "send-message"
  | "notify";

// ─── Presupuesto ────────────────────────────────────────────
export interface Budget {
  id: string;
  amount: number;
  description: string;
  status: "sent" | "approved" | "rejected" | "expired";
  createdAt: Date;
  items: BudgetItem[];
}

export interface BudgetItem {
  description: string;
  amount: number;
  quantity: number;
}

// ─── Lead ──────────────────────────────────────────────────
export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  equipment: string;
  problem: string;
  priority: Priority;
  priorityOverridden?: boolean;
  status: LeadStatus;
  pipelineStage: PipelineStage;
  source: string;
  tags: string[];
  assignedTech?: string;
  lastContact: Date;
  createdAt: Date;
  value?: number;
  notes: string;
  avatar?: string;
  budgets?: Budget[];
}

// ─── Mensaje ───────────────────────────────────────────────
export interface Message {
  id: string;
  leadId: string;
  content: string;
  type: MessageType;
  timestamp: Date;
  metadata?: Record<string, string>;
}

// ─── Conversación ──────────────────────────────────────────
export interface Conversation {
  id: string;
  leadId: string;
  leadName: string;
  leadAvatar?: string;
  lastMessage: string;
  lastMessageTime: Date;
  lastMessageType: MessageType;
  unread: number;
  priority: Priority;
  stage: PipelineStage;
  status: "active" | "pending" | "urgent" | "closed";
  messages: Message[];
}

// ─── Actividad ─────────────────────────────────────────────
export interface Activity {
  id: string;
  type:
    | "lead-created"
    | "message-received"
    | "status-changed"
    | "tech-assigned"
    | "automation-run"
    | "budget-sent"
    | "note-added";
  description: string;
  leadName: string;
  leadId: string;
  timestamp: Date;
  metadata?: Record<string, string>;
}

// ─── Métrica ───────────────────────────────────────────────
export interface Metric {
  label: string;
  value: string | number;
  trend: "up" | "down" | "stable";
  trendValue: string;
  icon: string;
}

// ─── Automatización (config) ───────────────────────────────
export interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: AutomationTrigger;
  triggerValue: string;
  actions: { type: AutomationAction; value: string }[];
  active: boolean;
  lastRun?: Date;
  runCount: number;
}

// ─── Punto de dato para charts ────────────────────────────
export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}

// ─── Eventos de tiempo real ────────────────────────────────
export type RealtimeEventType =
  | "new-message"
  | "lead-moved"
  | "notification"
  | "automation-triggered"
  | "status-change";

export interface RealtimeEvent {
  id: string;
  type: RealtimeEventType;
  data: Record<string, unknown>;
  timestamp: Date;
}

// ─── Utilidades de etapa ───────────────────────────────────
export const PIPELINE_STAGES: PipelineStage[] = [
  "nueva-consulta",
  "esperando-info",
  "calificado",
  "presupuesto-enviado",
  "aprobado",
  "agendado",
  "completado",
];

export const STAGE_LABELS: Record<PipelineStage, string> = {
  "nueva-consulta": "Nueva Consulta",
  "esperando-info": "Esperando Info",
  calificado: "Calificado",
  "presupuesto-enviado": "Presupuesto Enviado",
  aprobado: "Aprobado",
  agendado: "Agendado",
  completado: "Completado",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
  medium: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  high: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
};
