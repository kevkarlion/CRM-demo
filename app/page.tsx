"use client";

import { motion } from "framer-motion";

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-lg font-semibold text-white">
          Bienvenido a ThermoCRM
        </h2>
        <p className="text-sm text-zinc-500">
          Panel de administración de clientes y servicios de climatización
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Leads Activos", value: "—" },
          { label: "Pendientes", value: "—" },
          { label: "Completados Hoy", value: "—" },
          { label: "Tiempo Respuesta", value: "—" },
        ].map((card) => (
          <div
            key={card.label}
            className="glass-card rounded-xl p-5"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-white">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-8 text-center">
        <p className="text-zinc-500">
          Los módulos de dashboard, inbox, pipeline, automations y métricas se
          implementarán en los próximos PRs.
        </p>
      </div>
    </motion.div>
  );
}
