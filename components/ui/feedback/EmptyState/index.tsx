"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Componente para exibir estado vazio em tabelas e listas.
 */
export function EmptyState({
  title = "Nenhum item encontrado",
  description = "Não há dados disponíveis para exibir.",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 gap-3 text-center",
        className
      )}
    >
      <AlertCircle className="h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
      {action}
    </div>
  );
}
