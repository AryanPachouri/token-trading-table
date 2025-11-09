"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  variant = "secondary",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: "secondary" | "outline" | "info" }) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] border";
  const variants = {
    secondary: "bg-surface/60 border-border text-text/80",
    outline: "bg-transparent border-border text-text/80",
    info: "bg-accent/15 border-accent/30 text-accent-foreground"
  };
  return <span className={cn(base, variants[variant], className)} {...props} />;
}
