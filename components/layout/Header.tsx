"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  ChevronDown,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRealtime } from "@/features/realtime/realtime-provider";

// ─── Mapas de títulos ──────────────────────────────────────

const routeTitles: Record<string, string> = {
  "/": "Dashboard",
  "/inbox": "Inbox",
  "/pipeline": "Pipeline",
  "/automations": "Automaciones",
  "/metrics": "Métricas",
};

const routeDescriptions: Record<string, string> = {
  "/": "Panel principal con métricas en vivo",
  "/inbox": "Bandeja de conversaciones",
  "/pipeline": "Pipeline de ventas",
  "/automations": "Automatizaciones activas",
  "/metrics": "Analíticas y reportes",
};

// ─── Header ────────────────────────────────────────────────

export function Header() {
  const pathname = usePathname();
  const { status } = useRealtime();

  // Encontrar el título para la ruta actual
  const title = routeTitles[pathname] ?? "ThermoCRM";
  const description = routeDescriptions[pathname] ?? "";

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-[#0a0a0f]/80 px-6 backdrop-blur-xl"
    >
      {/* Título de página */}
      <div className="flex flex-col leading-tight">
        <h1 className="text-base font-semibold text-white">{title}</h1>
        {description && (
          <span className="text-xs text-zinc-500">{description}</span>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden md:block">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <Input
          placeholder="Buscar leads, conversaciones..."
          className="h-9 w-64 rounded-lg border-white/[0.06] bg-white/[0.04] pl-9 text-sm text-zinc-300 placeholder:text-zinc-600 focus-visible:border-emerald-500/30 focus-visible:ring-emerald-500/10"
        />
      </div>

      {/* Conexión en vivo */}
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.04] px-3 py-1.5">
        <Circle
          size={8}
          className={cn(
            "fill-current",
            status === "connected" && "text-emerald-500",
            status === "connecting" && "text-amber-500",
            status === "disconnected" && "text-red-500"
          )}
        />
        <span className="text-xs font-medium text-zinc-400">
          {status === "connected" && "En vivo"}
          {status === "connecting" && "Conectando..."}
          {status === "disconnected" && "Desconectado"}
        </span>
      </div>

      {/* Notificaciones */}
      <DropdownMenu>
        <DropdownMenuTrigger className="relative text-zinc-400 hover:text-white">
          <span className="relative inline-flex items-center justify-center">
            <Bell size={20} />
            <Badge
              variant="default"
              className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-emerald-500 p-0 text-[10px] font-bold text-white"
            >
              3
            </Badge>
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-0.5">
              <span className="text-sm font-medium">Nuevo lead urgente</span>
              <span className="text-xs text-zinc-500">
                Florencia Medina - Caldera se apaga sola
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-0.5">
              <span className="text-sm font-medium">Presupuesto aprobado</span>
              <span className="text-xs text-zinc-500">
                Laura Bustamante - $15.000
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-0.5">
              <span className="text-sm font-medium">Automatización ejecutada</span>
              <span className="text-xs text-zinc-500">
                Urgencia inmediata - Asignación automática
              </span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Avatar / Usuario */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 px-2 text-zinc-300 hover:text-white">
          <span className="flex items-center gap-2">
            <Avatar size="sm">
              <AvatarFallback>OP</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium md:inline">
              Operador
            </span>
            <ChevronDown size={14} className="text-zinc-500" />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configuración</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-400">
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </motion.header>
  );
}
