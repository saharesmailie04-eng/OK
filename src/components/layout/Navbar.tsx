"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navLinks, siteConfig } from "@/lib/content";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={images.logo}
            alt={siteConfig.name}
            width={140}
            height={35}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.slice(0, 5).map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-body transition-colors hover:text-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#pricing" variant="ghost" size="sm">
            Try it free
          </Button>
          <Button href="#pricing" size="sm">
            Get started now
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-dark lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-border bg-white transition-all duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-surface hover:text-dark"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4">
            <Button href="#pricing" variant="outline" size="sm">
              Try it free
            </Button>
            <Button href="#pricing" size="sm">
              Get started now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
