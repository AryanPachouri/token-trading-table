"use client";

import { PulseTabs } from "./_components/PulseTabs";
import { ControlsBar } from "./_components/ControlsBar";
import TokenTable from "./_components/TokenTable";

export default function Page() {
  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight heading-grad">
          Token Discovery
        </h1>
        <p className="text-sm text-text-muted">
          Live market overview. Tabs reflect discovery categories; data updates every ~2s (mock).
        </p>
      </header>

      <PulseTabs />
      <ControlsBar />

      <TokenTable />
    </section>
  );
}
