"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { integrations } from "@/lib/content";

export function Integrations() {
  const doubled = [...integrations, ...integrations];

  return (
    <section id="integrations" className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Integrations"
            title="Connect with the tools you already use"
            description="Seamlessly integrate with your financial platforms, data sources, and tools to keep everything connected and up to date."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="mt-8 flex justify-center">
            <Button href="#pricing" variant="outline">
              Explore all integrations
            </Button>
          </div>
        </AnimateIn>
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="flex animate-marquee gap-6">
          {doubled.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex shrink-0 items-center justify-center rounded-2xl border border-border bg-surface px-8 py-4 text-sm font-semibold text-dark"
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-lg font-semibold text-dark">
        100+ integrations available and growing
      </p>
    </section>
  );
}
