"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "income" | "expense" | "both" | "muted";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary/10 text-primary",
  income: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  expense: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  both: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
  muted: "bg-muted text-muted-foreground",
};

/**
 * Badge reutilizável para indicar status de transações e categorias.
 */
export function AppBadge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
