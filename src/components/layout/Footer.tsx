import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PawthLogo } from "@/components/visuals/PawthLogo";
import { footerLinks, siteConfig } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-container px-[30px] py-16 text-center">
          <h2 className="text-section-title text-white">
            Ready to care smarter?
          </h2>
          <p className="mx-auto mt-4 max-w-narrow text-body text-white/70">
            A modern platform for pet health tracking and daily care insights.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="#pricing" size="lg">
              Get started now
            </Button>
            <Button
              href="#overview"
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10"
            >
              View demo
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-container px-[30px] py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <PawthLogo inverted />
            <p className="mt-4 max-w-xs text-caption leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
            <p className="mt-4 text-caption text-white/60">{siteConfig.email}</p>
          </div>

          {(
            [
              ["Product", footerLinks.product],
              ["Company", footerLinks.company],
              ["Resources", footerLinks.resources],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-caption font-semibold text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-caption text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-caption text-white/50">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-caption text-white/50">
            Layout inspired by{" "}
            <a
              href="https://www.framer.com/marketplace/templates/fintechx/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 underline-offset-2 hover:underline"
            >
              FintechX
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
