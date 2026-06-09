"use client";

import { useState } from "react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCases } from "@/lib/content";
import { cn } from "@/lib/utils";

export function UseCases() {
  const [active, setActive] = useState(0);
  const current = useCases[active];

  return (
    <section id="use-cases" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Use cases"
            title="Who this platform is built for"
          />
        </AnimateIn>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {useCases.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                active === i
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "bg-surface text-body hover:bg-surface-alt",
              )}
            >
              {item.title}
            </button>
          ))}
        </div>

        <AnimateIn delay={0.1}>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
            <h3 className="text-2xl font-bold text-dark">{current.title}</h3>
            <p className="mt-4 text-body leading-relaxed">{current.description}</p>
            <div className="mt-8 inline-block rounded-2xl bg-white px-8 py-6 shadow-sm">
              <p className="text-3xl font-bold text-primary">{current.stat}</p>
              <p className="mt-1 text-sm text-body">{current.statLabel}</p>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-body">
            {["10,000+ Users", "4.9 Rating", "Real-time insights", "Secure & compliant"].map(
              (item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-surface px-4 py-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </span>
              ),
            )}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
