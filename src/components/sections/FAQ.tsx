"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateIn>
            <div>
              <SectionHeader
                title="Frequently asked questions"
                description="Find quick answers to common questions about the platform, pricing, and security."
                align="left"
              />
              <div className="mt-10 rounded-3xl border border-border bg-surface p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  You
                </p>
                <h3 className="mt-2 text-xl font-bold text-dark">
                  Still have questions?
                </h3>
                <p className="mt-2 text-sm text-body">
                  Reach out, and our team will guide you.
                </p>
                <Button href="mailto:support@yourbrand.com" className="mt-6">
                  Talk to our team
                </Button>
              </div>
            </div>
          </AnimateIn>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <AnimateIn key={faq.question} delay={0.05 * i}>
                  <div className="overflow-hidden rounded-2xl border border-border bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-semibold text-dark">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-dark">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300",
                        isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0",
                      )}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-body">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
