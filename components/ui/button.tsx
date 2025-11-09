"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "subtle" | "ghost";
  size?: "sm" | "md";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "default", size = "md", ...props },
  ref
) {
  const base =
    "inline-flex items-center justify-center rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0";
  const variants = {
    default:
      "bg-[linear-gradient(135deg,#6EE7F9_0%,#60A5FA_60%,#8B5CF6_100%)] text-[#001219] hover:opacity-95 shadow-[0_8px_30px_rgba(110,231,249,0.18)]",
    outline:
      "border border-border/70 bg-surface/40 text-text hover:bg-surfaceAlt/70",
    subtle:
      "bg-white/5 text-text hover:bg-white/10 border border-white/10",
    ghost:
      "text-text hover:bg-white/5"
  };
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm"
  };
  return (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
});
