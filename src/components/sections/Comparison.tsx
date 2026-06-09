"use client";

import { Check, X } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { comparisonChallenges, comparisonStats } from "@/lib/content";

export function Comparison() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            title="Smarter decisions start with clear data"
            description="See how FintechX transforms the way you manage and understand your investments."
          />
        </AnimateIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <AnimateIn delay={0.1}>
            <div className="rounded-3xl border border-border bg-surface p-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-body">
                <X size={14} className="text-red-500" />
                Before FintechX
              </div>
              <h3 className="text-xl font-bold text-dark">
                Challenges of managing investments today
              </h3>
              <ul className="mt-6 space-y-4">
                {comparisonChallenges.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100">
                      <X size={12} className="text-red-500" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {comparisonStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white p-4 text-center"
                  >
                    <p className="text-3xl font-bold text-red-500">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-body">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <Check size={14} />
                After FintechX
              </div>
              <h3 className="text-xl font-bold text-dark">
                One platform for complete financial clarity
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  "All your accounts unified in a single dashboard",
                  "AI-powered buy, hold, or sell recommendations",
                  "Automated tracking with real-time updates",
                  "Decisions backed by live market intelligence",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check size={12} className="text-primary" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { value: "3X", label: "Faster decision-making" },
                  { value: "92%", label: "Data clarity improvement" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white p-4 text-center shadow-sm"
                  >
                    <p className="text-3xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-body">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
