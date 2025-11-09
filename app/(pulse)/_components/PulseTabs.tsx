"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { setActiveTab } from "@/features/preferences/slice";

const tabs = [
  { key: "new", label: "New Pairs" },
  { key: "final", label: "Final Stretch" },
  { key: "migrated", label: "Migrated" }
] as const;

export function PulseTabs() {
  const active = useAppSelector((s) => s.preferences.activeTab);
  const dispatch = useAppDispatch();
  return (
    <Tabs value={active} onValueChange={(v) => dispatch(setActiveTab(v as any))}>
      <TabsList>
        {tabs.map((t) => (
          <TabsTrigger key={t.key} value={t.key}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
