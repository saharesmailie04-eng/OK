"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { heroBadges, siteConfig } from "@/lib/content";
import { images } from "@/lib/images";

const badgeIcons = [Star, Shield, Sparkles];

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-[10%] h-24 w-40 rounded-full bg-white/60 blur-sm"
        />
        <motion.div
          animate={{ x: [0, -15, 0], y: [0, 8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-48 right-[15%] h-16 w-32 rounded-full bg-white/50 blur-sm"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-dark sm:text-6xl lg:text-7xl">
              <span className="block">Finance</span>
              <span className="block text-primary">Platform</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-body sm:text-xl">
              {siteConfig.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            {heroBadges.map((badge, i) => {
              const Icon = badgeIcons[i];
              return (
                <div
                  key={badge}
                  className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-dark"
                >
                  <Icon size={16} className="text-primary" />
                  {badge}
                </div>
              );
            })}
          </motion.div>

          <p className="mt-6 text-sm text-muted">
            Trusted by investors and financial teams
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-2xl shadow-primary/10 sm:rounded-3xl sm:p-3">
            <Image
              src={images.heroDashboard}
              alt="FintechX dashboard preview"
              width={1600}
              height={928}
              className="w-full rounded-xl sm:rounded-2xl"
              priority
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden sm:block">
            <Image
              src={images.phoneMockup}
              alt="Mobile app preview"
              width={195}
              height={240}
              className="animate-float drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
