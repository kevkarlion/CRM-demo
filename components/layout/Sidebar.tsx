"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquare,
  Kanban,
  Zap,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// ─── Navegación ────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: <LayoutDashboard size={20} /> },
  { label: "Inbox", href: "/inbox", icon: <MessageSquare size={20} /> },
  { label: "Pipeline", href: "/pipeline", icon: <Kanban size={20} /> },
  { label: "Automaciones", href: "/automations", icon: <Zap size={20} /> },
  { label: "Métricas", href: "/metrics", icon: <BarChart3 size={20} /> },
];

// ─── Props ──────────────────────────────────────────────────

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

// ─── Sidebar ───────────────────────────────────────────────

export function Sidebar({ mobile, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isCollapsible = !mobile;

  const handleNavClick = (href: string) => {
    // Cerrar Sheet en mobile después de navegar
    if (mobile && onClose) {
      onClose();
    }
  };

  return (
    <motion.aside
      layout
      className={cn(
        "relative z-30 flex h-screen flex-col border-r border-white/[0.06] bg-[#0a0a0f/95] backdrop-blur-xl",
        isCollapsible ? (collapsed ? "w-[68px]" : "w-[240px]") : "w-[240px]"
      )}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 pt-6 pb-4",
          isCollapsible && collapsed && "justify-center px-2"
        )}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-500/20">
          <Flame size={18} className="text-white" />
        </div>
        <AnimatePresence mode="wait">
          {(!isCollapsible || !collapsed) && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="text-base font-bold tracking-tight text-white"
            >
              ThermoCRM
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-2 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Tooltip key={item.href}>
              <TooltipTrigger>
                <Link
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isCollapsible && collapsed && "justify-center px-2",
                    isActive
                      ? "bg-white/[0.08] text-white shadow-sm"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                  )}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId={mobile ? undefined : "sidebar-active"}
                      className="absolute inset-0 rounded-lg bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.icon}</span>
                  <AnimatePresence mode="wait">
                    {(!isCollapsible || !collapsed) && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.12 }}
                        className="relative z-10"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </TooltipTrigger>
              {isCollapsible && collapsed && (
                <TooltipContent side="right">{item.label}</TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </nav>

      <Separator className="mx-2 w-auto bg-white/[0.06]" />

      {/* Perfil / Config */}
      <div className="p-2 space-y-1">
        <Tooltip>
          <TooltipTrigger className="w-full">
            <span
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-all hover:bg-white/[0.04] hover:text-zinc-200",
                isCollapsible && collapsed && "justify-center px-2"
              )}
            >
              <Settings size={20} />
              <AnimatePresence mode="wait">
                {(!isCollapsible || !collapsed) && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.12 }}
                  >
                    Configuración
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </TooltipTrigger>
          {isCollapsible && collapsed && (
            <TooltipContent side="right">Configuración</TooltipContent>
          )}
        </Tooltip>

        {!isCollapsible || !collapsed ? (
          <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
            <Avatar size="sm">
              <AvatarFallback>OP</AvatarFallback>
            </Avatar>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium text-zinc-200">
                Operador
              </span>
              <span className="text-xs text-zinc-500">Demo CRM</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <Avatar size="sm">
              <AvatarFallback>OP</AvatarFallback>
            </Avatar>
          </div>
        )}
      </div>

      {/* Toggle collapse — solo desktop */}
      {isCollapsible && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-1/2 z-20 flex size-6 items-center justify-center rounded-full border border-white/[0.06] bg-[#12121a] text-zinc-400 shadow-lg transition-colors hover:border-white/[0.12] hover:text-white"
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <ChevronLeft size={14} />
          )}
        </button>
      )}
    </motion.aside>
  );
}
