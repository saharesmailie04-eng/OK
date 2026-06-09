"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
              What investors say about the platform
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-body">
              {["4.9/5 Rating", "75+ Testimonials", "10K+ Growth community"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="mx-auto mt-12 max-w-3xl">
            <div className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
              <div className="flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="mt-6 text-lg leading-relaxed text-dark sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <p className="mt-6 font-semibold text-dark">{current.name}</p>
              <p className="text-sm text-body">{current.role}</p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-dark transition-colors hover:bg-surface"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? "w-6 bg-primary" : "w-2 bg-border"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-dark transition-colors hover:bg-surface"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="mt-10 flex justify-center">
            <Button href="#pricing">Get started today</Button>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
