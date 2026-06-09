"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Platform stats"
            title="Powering smarter investment decisions"
            description="Real-time insights, advanced analytics, and secure infrastructure working together."
          />
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} delay={0.06 * i}>
              <div className="rounded-3xl border border-border bg-white p-8">
                <p className="text-sm font-medium text-body">{stat.label}</p>
                <p className="mt-2 text-4xl font-bold text-dark">{stat.value}</p>
                <p className="mt-2 text-sm text-body">{stat.description}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
