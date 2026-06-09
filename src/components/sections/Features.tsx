"use client";

import { ArrowRight, BarChart3, Bell, Brain, LineChart, Shield } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { features } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = [Shield, LineChart, BarChart3, Brain, Bell];

export function Features() {
  return (
    <section id="features" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Core features"
            title="Everything you need to invest confidently"
            description="Professional tools designed for active traders and long-term investors managing diverse portfolios."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="mt-8 flex justify-center">
            <Button href="#overview" variant="outline">
              View all features
              <ArrowRight size={16} />
            </Button>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = icons[i];
            const isLarge = i === 2;

            return (
              <AnimateIn key={feature.title} delay={0.05 * i}>
                <div
                  className={cn(
                    "group h-full rounded-3xl border border-border bg-white p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
                    isLarge && "sm:col-span-2 lg:col-span-1",
                  )}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-body">
                    {feature.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-dark">
                    {feature.title}
                  </h3>
                  {"items" in feature && feature.items ? (
                    <ul className="mt-4 space-y-2">
                      {feature.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-body"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-body">
                      {feature.description}
                    </p>
                  )}
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
