"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { steps } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="How it works"
            title="Start investing in minutes"
            description="Connect your accounts, let AI analyze your data, and get clear insights to invest with confidence."
          />
        </AnimateIn>

        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {[
            { value: "100%", label: "Secure, encrypted data protection" },
            { value: "2 Minutes", label: "Set up to connect and begin instantly" },
          ].map((item) => (
            <AnimateIn key={item.label}>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{item.value}</p>
                <p className="mt-1 max-w-xs text-sm text-body">{item.label}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, i) => (
            <AnimateIn key={step.number} delay={0.1 * i}>
              <div className="relative rounded-3xl border border-border bg-white p-8">
                <span className="text-sm font-bold uppercase tracking-wider text-primary">
                  Step {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold text-dark">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {step.description}
                </p>
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden h-0.5 w-8 -translate-y-1/2 bg-primary/30 lg:block" />
                )}
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
