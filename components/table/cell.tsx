"use client";

import { cn } from "@/lib/cn";
import { ReactNode } from "react";

export function Cell({
  children,
  className,
  align = "left"
}: {
  children: ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}) {
  return (
    <div
      className={cn(
        "text-sm truncate",
        align === "right" && "text-right",
        align === "center" && "text-center",
        className
      )}
    >
      {children}
    </div>
  );
}
