"use client";

import { ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PawthDashboard } from "@/components/visuals/PawthDashboard";
import { overviewBenefits } from "@/lib/content";

export function Overview() {
  return (
    <section id="overview" className="bg-white py-section-sm sm:py-section">
      <div className="mx-auto max-w-container px-[30px]">
        <AnimateIn>
          <SectionHeader
            eyebrow="Platform overview"
            title="See your pet care hub in action"
            description="Explore a real-time dashboard that brings health records, routines, and AI insights together in one clear view."
          />
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="mt-8 flex flex-wrap justify-center gap-[16px]">
            <Button href="#features" variant="outline">
              Explore features
            </Button>
            <Button href="#pricing">
              Try the live demo
              <ArrowRight size={16} />
            </Button>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="relative mx-auto mt-14 max-w-content overflow-hidden rounded-[30px] border border-surface-alt bg-surface p-2 shadow-card">
            <PawthDashboard compact />
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-[30px] sm:grid-cols-3">
          {overviewBenefits.map((benefit, i) => (
            <AnimateIn key={benefit.title} delay={0.1 * i}>
              <div className="text-center sm:text-left">
                <h3 className="text-body-lg font-bold text-dark">{benefit.title}</h3>
                <p className="mt-2 text-caption leading-relaxed text-body">
                  {benefit.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
