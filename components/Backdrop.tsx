"use client";

import { useEffect, useRef } from "react";

export function Backdrop() {
  const scrim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero || !scrim.current) return;
      const p = Math.min(1, window.scrollY / (hero.offsetHeight * 0.72));
      scrim.current.style.opacity = String(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <video
        className="pointer-events-none fixed inset-0 z-0 h-screen w-full object-cover object-[72%_center]"
        autoPlay
        muted
        loop
        playsInline
        src="/hero.mp4"
      />
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/15" />
      <div ref={scrim} className="pointer-events-none fixed inset-0 z-0 bg-ink opacity-0" />
    </>
  );
}
