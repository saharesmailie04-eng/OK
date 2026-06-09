"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart, Play, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PawthDashboard } from "@/components/visuals/PawthDashboard";
import { PawthPhoneMockup } from "@/components/visuals/PawthPhoneMockup";
import { heroBadges, siteConfig } from "@/lib/content";
import { tokens } from "@/lib/design-tokens";

const badgeIcons = [Star, Shield, Heart];

export function Hero() {
  return (
    <section className="gradient-hero gradient-hero-glow relative overflow-hidden pt-[120px] pb-[80px] sm:pt-[140px] sm:pb-[100px]">
      {/* CSS-owned decorative glows — no CDN assets */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-pulse-glow absolute -top-32 left-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[80px]" />
        <div className="absolute top-1/3 -right-20 h-[350px] w-[350px] rounded-full bg-accent/8 blur-[100px]" />
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-36 left-[8%] h-20 w-36 rounded-full bg-white/50 blur-md"
        />
        <motion.div
          animate={{ x: [0, -18, 0], y: [0, 10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-52 right-[12%] h-14 w-28 rounded-full bg-surface-blue/60 blur-md"
        />
      </div>

      <div className="relative mx-auto max-w-container px-[30px]">
        <div className="mx-auto max-w-content text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: tokens.motion.duration, ease: tokens.motion.ease }}
          >
            <h1 className="text-hero font-heading text-dark">
              <span className="block">Pet Care</span>
              <span className="block text-primary">Platform</span>
            </h1>
            <p className="mx-auto mt-[30px] max-w-narrow text-body text-[18px] leading-[1.5] sm:text-[20px]">
              {siteConfig.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: tokens.motion.duration,
              delay: 0.15,
              ease: tokens.motion.ease,
            }}
            className="mt-[30px] flex flex-wrap items-center justify-center gap-[16px]"
          >
            <Button href="#pricing" size="lg">
              Get started now
              <ArrowRight size={18} />
            </Button>
            <Button href="#overview" variant="outline" size="lg">
              <Play size={16} className="fill-current" />
              View demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: tokens.motion.duration,
              delay: 0.3,
              ease: tokens.motion.ease,
            }}
            className="mt-[40px] flex flex-wrap items-center justify-center gap-[10px]"
          >
            {heroBadges.map((badge, i) => {
              const Icon = badgeIcons[i];
              return (
                <div
                  key={badge}
                  className="glass-badge flex items-center gap-[10px] rounded-full px-4 py-2 text-caption font-semibold text-dark"
                >
                  <Icon size={15} className="text-primary" />
                  {badge}
                </div>
              );
            })}
          </motion.div>

          <p className="mt-[24px] text-caption text-body">
            Trusted by pet parents and veterinary teams
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: tokens.motion.durationSlow,
            delay: 0.4,
            ease: tokens.motion.ease,
          }}
          className="relative mx-auto mt-[60px] max-w-content"
        >
          <div className="rounded-[20px] border border-surface-alt bg-white p-2 shadow-card-hover sm:rounded-[30px] sm:p-3">
            <PawthDashboard />
          </div>
          <div className="absolute -bottom-4 -right-2 hidden sm:block">
            <PawthPhoneMockup />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
