"use client";

import { Lock, Server, ShieldCheck, UserCheck } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { securityFeatures } from "@/lib/content";

const icons = [Lock, Server, UserCheck, ShieldCheck];

export function Security() {
  return (
    <section className="bg-dark py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Security & compliance"
            title="Your data is protected at every level"
            align="center"
            className="[&_h2]:text-white [&_p]:text-white/70"
          />
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="mt-8 flex justify-center">
            <Button href="#pricing" size="lg">
              Get started now
            </Button>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {securityFeatures.map((feature, i) => {
            const Icon = icons[i];
            return (
              <AnimateIn key={feature} delay={0.08 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <Icon size={24} />
                  </div>
                  <p className="mt-4 font-semibold text-white">{feature}</p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
