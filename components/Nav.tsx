"use client";

import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#study", label: "Study" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#hero" className="text-sm tracking-[0.18em] text-cream">
          SG
        </a>
        <nav className="flex items-center gap-5 text-[13px] text-cream/80">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hidden transition hover:text-cream sm:inline">
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-amber/70 px-3 py-1.5 text-amber transition hover:bg-amber hover:text-ink"
          >
            Email
          </a>
        </nav>
      </div>
    </header>
  );
}
