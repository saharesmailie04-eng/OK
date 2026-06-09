"use client";

import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { images } from "@/lib/images";

export function FounderQuote() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
            <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-3xl">
              <Image
                src={images.founderAvatar}
                alt="Founder"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <blockquote className="text-xl font-medium leading-relaxed text-dark sm:text-2xl">
                &ldquo;We built this platform to remove the guesswork from investing
                and give people clear, data-driven insights.&rdquo;
              </blockquote>
              <p className="mt-4 text-sm font-semibold text-body">
                Founder & CEO
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
