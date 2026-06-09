"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { pricingPlans } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeader
            eyebrow="Subscription plans"
            title="Transparent pricing without hidden fees"
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span
              className={cn(
                "text-sm font-medium",
                !yearly ? "text-dark" : "text-body",
              )}
            >
              Monthly
            </span>
            <button
              type="button"
              onClick={() => setYearly(!yearly)}
              className={cn(
                "relative h-7 w-12 rounded-full transition-colors",
                yearly ? "bg-primary" : "bg-border",
              )}
              aria-label="Toggle yearly pricing"
            >
              <span
                className={cn(
                  "absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
                  yearly && "translate-x-5",
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium",
                yearly ? "text-dark" : "text-body",
              )}
            >
              Yearly
            </span>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              20% off
            </span>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const price =
              plan.price !== null
                ? yearly
                  ? Math.round(plan.price * 0.8)
                  : plan.price
                : null;

            return (
              <AnimateIn key={plan.name} delay={0.08 * i}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl border bg-white p-8",
                    plan.popular
                      ? "border-primary shadow-xl shadow-primary/10"
                      : "border-border",
                  )}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                      Popular
                    </span>
                  )}
                  <p className="text-sm font-medium text-primary">{plan.badge}</p>
                  <h3 className="mt-2 text-2xl font-bold text-dark">
                    {plan.name}
                  </h3>

                  {price !== null ? (
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-dark">
                        ${price}
                      </span>
                      <span className="text-body">/month</span>
                    </div>
                  ) : (
                    <p className="mt-4 text-sm leading-relaxed text-body">
                      {plan.description}
                    </p>
                  )}

                  <Button
                    href="#pricing"
                    variant={plan.popular ? "primary" : "outline"}
                    className="mt-6 w-full"
                  >
                    {plan.cta}
                  </Button>

                  {plan.features.length > 0 && (
                    <ul className="mt-8 space-y-3 border-t border-border pt-8">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-body"
                        >
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-body">
          7-day free trial available · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
