"use client";

import { cn } from "@/lib/utils";

interface TotalsRowProps {
  label: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
  isTotal?: boolean;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

/**
 * Totals row for report tables (by person or by category).
 * Renders income, expense and balance with semantic colours.
 */
export function TotalsRow({ label, totalIncome, totalExpense, balance, isTotal = false }: TotalsRowProps) {
  const isPositive = balance >= 0;

  return (
    <tr
      className={cn(
        isTotal
          ? "border-t-2 border-border bg-muted/60 font-semibold"
          : "border-b border-border last:border-0"
      )}
    >
      <td className={cn("px-4 py-3 text-foreground", isTotal && "font-bold")}>{label}</td>
      <td className="px-4 py-3 text-right text-emerald-600 dark:text-emerald-400 font-medium">
        {formatCurrency(totalIncome)}
      </td>
      <td className="px-4 py-3 text-right text-rose-600 dark:text-rose-400 font-medium">
        {formatCurrency(totalExpense)}
      </td>
      <td
        className={cn(
          "px-4 py-3 text-right font-semibold",
          isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
        )}
      >
        {formatCurrency(balance)}
      </td>
    </tr>
  );
}
