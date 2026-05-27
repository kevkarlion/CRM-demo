// ============================================================
// ThermoCRM — Motor de reglas de prioridad automática
// ============================================================
//
// Asigna prioridad a cada lead según:
//   - Palabras clave en el problema
//   - Tiempo sin respuesta
//   - Fuente de contacto
//   - Tipo de equipo
//   - Etapa del pipeline
// ============================================================

import type { Lead, Priority } from "./types";

// ─── Resultado ──────────────────────────────────────────────

export interface PriorityResult {
  priority: Priority;
  reason: string;
}

// ─── Palabras clave de urgencia ─────────────────────────────

const URGENT_KEYWORDS = [
  "no prende",
  "no enciende",
  "pérdida de gas",
  "olor a gas",
  "emergencia",
  "se apaga",
  "pierde agua",
  "inundación",
  "sin calefacción",
  "no funciona",
  "cortocircuito",
  "hace corto",
  "humo",
  "llama",
  "explosión",
];

const HIGH_KEYWORDS = [
  "baja presión",
  "no calienta",
  "no enfría",
  "ruido extraño",
  "goteo",
  "pérdida",
  "no tira agua caliente",
  "tira aire frío",
  "no responde",
  "falla",
  "intermitente",
];

const MEDIUM_KEYWORDS = [
  "mantenimiento",
  "service",
  "revisión",
  "consulta",
  "presupuesto",
  "cotizar",
  "opciones",
  "cambio",
  "instalación",
  "nuevo",
  "nueva",
];

// ─── Pesos por fuente ───────────────────────────────────────

const SOURCE_WEIGHTS: Record<string, number> = {
  whatsapp: 2,   // más urgente: el cliente está online ahora
  instagram: 1,
  web: 0,
  google: 0,
  recomendación: -1, // menos urgente: viene referido, más caliente
};

// ─── Pesos por equipo ──────────────────────────────────────

const EQUIPMENT_URGENCY: Record<string, number> = {
  caldera: 2,      // crítica en invierno
  calefón: 2,      // crítica en invierno
  "sistema central": 2,
  radiadores: 1,
  termotanque: 1,
  "aire acondicionado": 0,  // depende de la temporada
  split: 0,
};

// ─── Pesos por etapa ───────────────────────────────────────

const STAGE_WEIGHTS: Record<string, number> = {
  "nueva-consulta": 1,           // recién llega, hay que responder
  "esperando-info": 0,
  calificado: 0,
  "presupuesto-enviado": 1,      // esperando respuesta, mantener caliente
  aprobado: -1,                  // ya cerraron, baja urgencia
  agendado: -1,
  completado: -2,
};

// ─── Regla principal ───────────────────────────────────────

export function calculatePriority(lead: Lead): PriorityResult {
  const problem = lead.problem.toLowerCase();
  const source = lead.source.toLowerCase();
  const equipment = lead.equipment.toLowerCase();
  const stage = lead.pipelineStage;

  // 1. Palabras clave — tienen prioridad máxima
  for (const kw of URGENT_KEYWORDS) {
    if (problem.includes(kw)) {
      return { priority: "urgent", reason: `Palabra clave: "${kw}"` };
    }
  }

  // 2. Sistema de puntuación
  let score = 0;
  const reasons: string[] = [];

  // Keywords high
  for (const kw of HIGH_KEYWORDS) {
    if (problem.includes(kw)) {
      score += 2;
      reasons.push(`Síntoma: "${kw}"`);
      break; // solo suma una vez
    }
  }

  // Keywords medium (restan urgencia — es consulta, no emergencia)
  for (const kw of MEDIUM_KEYWORDS) {
    if (problem.includes(kw)) {
      score -= 1;
      reasons.push(`Tipo consulta: "${kw}"`);
      break;
    }
  }

  // Fuente
  const sourceWeight = SOURCE_WEIGHTS[source] ?? 0;
  if (sourceWeight !== 0) {
    score += sourceWeight;
    reasons.push(`Fuente: ${source}`);
  }

  // Equipo
  const equipWeight = EQUIPMENT_URGENCY[equipment] ?? 0;
  if (equipWeight !== 0) {
    score += equipWeight;
    reasons.push(`Equipo: ${equipment}`);
  }

  // Etapa
  const stageWeight = STAGE_WEIGHTS[stage] ?? 0;
  if (stageWeight !== 0) {
    score += stageWeight;
    reasons.push(`Etapa: ${stage}`);
  }

  // Tiempo sin respuesta (más de 48h sin contacto → sube urgencia)
  const hoursSinceContact =
    (Date.now() - lead.lastContact.getTime()) / (1000 * 60 * 60);
  if (hoursSinceContact > 48) {
    score += 1;
    reasons.push(`Sin contacto >48h`);
  }

  // Lead reciente (menos de 2h desde creación → alta atención)
  const hoursSinceCreation =
    (Date.now() - lead.createdAt.getTime()) / (1000 * 60 * 60);
  if (hoursSinceCreation < 2) {
    score += 1;
    reasons.push(`Lead reciente`);
  }

  // 3. Traducir score a prioridad
  let priority: Priority;
  if (score >= 3) {
    priority = "urgent";
  } else if (score >= 1) {
    priority = "high";
  } else if (score >= -1) {
    priority = "medium";
  } else {
    priority = "low";
  }

  const reason = reasons.length > 0 ? reasons.join(" · ") : "Prioridad base";

  return { priority, reason };
}
