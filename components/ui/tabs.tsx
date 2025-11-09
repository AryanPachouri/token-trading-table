"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;

export const TabsList = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-surface/60 p-1 border border-border",
      className
    )}
    {...props}
  />
);

export const TabsTrigger = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      "px-3.5 py-1.5 text-sm rounded-lg transition",
      "text-text/80 data-[state=active]:text-[#001219] relative",
      "data-[state=active]:shadow-[0_6px_18px_rgba(110,231,249,0.25)]",
      // gradient pill when active
      "data-[state=active]:bg-[linear-gradient(135deg,#6EE7F9_0%,#60A5FA_60%,#8B5CF6_100%)]",
      "hover:bg-white/5",
      className
    )}
    {...props}
  />
);
