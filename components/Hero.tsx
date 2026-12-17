"use client";

import { motion } from "framer-motion";
import { profile, stats } from "@/lib/content";

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-end pb-16 pt-28 md:items-center md:pb-0">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {profile.eyebrow}
        </motion.p>
        <h1 className="mt-5 max-w-3xl font-serif text-[clamp(3.1rem,7.4vw,6.4rem)] leading-[0.92] tracking-[-0.03em] text-cream [text-shadow:0_10px_40px_rgba(0,0,0,0.45)]">
          {profile.headlineLead}
          <span className="italic text-amber"> {profile.headlineEmphasis}</span>
        </h1>
        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {profile.sub}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
        >
          <a href="#work" className="rounded-full bg-amber px-5 py-2.5 text-sm font-medium text-ink">
            See the work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-cream/30 px-5 py-2.5 text-sm text-cream backdrop-blur-sm"
          >
            Get in touch
          </a>
        </motion.div>
        <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-2xl text-cream">{stat.value}</dt>
              <dd className="mt-1 text-xs leading-snug text-mist">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[11px] tracking-[0.28em] text-cream/70 md:block"
      >
        SCROLL
      </a>
    </section>
  );
}
