"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  variant?: "default" | "income" | "expense" | "balance" | "neutral";
  icon?: React.ReactNode;
  className?: string;
}

const variantMap: Record<string, string> = {
  default: "text-foreground",
  income: "text-emerald-600 dark:text-emerald-400",
  expense: "text-rose-600 dark:text-rose-400",
  balance: "text-sky-600 dark:text-sky-400",
  neutral: "text-foreground",
};

/**
 * Cartão de estatística para o dashboard e relatórios.
 */
export function StatCard({
  title,
  value,
  description,
  variant = "default",
  icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-5 shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {icon && (
          <span className="text-muted-foreground">{icon}</span>
        )}
      </div>
      <p className={cn("text-2xl font-bold", variantMap[variant])}>{value}</p>
      {description && (
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
