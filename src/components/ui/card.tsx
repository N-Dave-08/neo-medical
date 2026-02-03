import type React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent";
}

export function Card({ className, variant = "default", ...props }: CardProps) {
  const base = "rounded-lg border p-3";
  const variants: Record<string, string> = {
    default:
      "bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800",
    accent:
      "bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700",
  };

  return <div className={cn(base, variants[variant], className)} {...props} />;
}
