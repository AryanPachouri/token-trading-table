"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { toggleDensity } from "@/features/preferences/slice";
import { RefreshCw, Gauge, MonitorSmartphone } from "lucide-react";

export function ControlsBar() {
  const density = useAppSelector((s) => s.preferences.density);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant="secondary" className="rounded-full">≤ 2px pixel match goal</Badge>
        <Badge variant="outline" className="rounded-full">No CLS</Badge>
        <Badge variant="outline" className="rounded-full hidden sm:inline-flex">≥90 Lighthouse</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => dispatch(toggleDensity())} title="Toggle density">
          <Gauge className="size-4 mr-2" /> {density === "compact" ? "Compact" : "Comfort"}
        </Button>
        <Button variant="outline" size="sm" onClick={() => location.reload()} title="Reload page">
          <RefreshCw className="size-4 mr-2" /> Reload
        </Button>
        <Button variant="default" size="sm" asChild className="shadow-sm shadow-blue-500/20">
          <a href="https://axiom.trade/pulse" target="_blank" rel="noreferrer">
            <MonitorSmartphone className="size-4 mr-2" /> Reference
          </a>
        </Button>
      </div>
    </div>
  );
}
