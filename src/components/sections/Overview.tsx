"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { overviewBenefits } from "@/lib/content";
import { images } from "@/lib/images";

export function Overview() {
  return (
    <section id="overview" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Platform overview"
            title="See your financial intelligence in action"
            description="Explore a real-time dashboard that brings your portfolio, insights, and risk analysis together in one clear view."
          />
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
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
          <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xl">
            <Image
              src={images.overviewDashboard}
              alt="Platform dashboard overview"
              width={1186}
              height={548}
              className="w-full rounded-2xl"
            />
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {overviewBenefits.map((benefit, i) => (
            <AnimateIn key={benefit.title} delay={0.1 * i}>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-bold text-dark">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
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
