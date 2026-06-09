"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";
import { AvatarPlaceholder } from "@/components/visuals/AvatarPlaceholder";

export function FounderQuote() {
  return (
    <section className="bg-surface py-section-sm sm:py-section">
      <div className="mx-auto max-w-container px-[30px]">
        <AnimateIn>
          <div className="mx-auto flex max-w-content flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
            <AvatarPlaceholder initials="PC" size="lg" />
            <div>
              <blockquote className="text-body-lg font-medium leading-relaxed text-dark sm:text-[24px] sm:leading-[1.4]">
                &ldquo;We built Pawth to remove the guesswork from pet care and
                give families clear, data-driven health insights.&rdquo;
              </blockquote>
              <p className="mt-4 text-caption font-semibold text-body">
                Founder & CEO
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
