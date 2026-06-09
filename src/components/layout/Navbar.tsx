"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PawthLogo } from "@/components/visuals/PawthLogo";
import { navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-surface-alt/80 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-container items-center justify-between px-[30px]">
        <Link href="/" aria-label="Pawth home">
          <PawthLogo />
        </Link>

        <div className="hidden items-center gap-[30px] lg:flex">
          {navLinks.slice(0, 5).map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-caption font-medium text-body transition-colors hover:text-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-[10px] lg:flex">
          <Button href="#pricing" variant="ghost" size="sm">
            Try it free
          </Button>
          <Button href="#pricing" size="sm">
            Get started now
          </Button>
        </div>

        <button
          type="button"
          className="rounded-[10px] p-2 text-dark lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-surface-alt bg-white transition-all duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-[30px] py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-[10px] px-3 py-2.5 text-caption font-medium text-body hover:bg-surface hover:text-dark"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-[10px] border-t border-surface-alt pt-4">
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
