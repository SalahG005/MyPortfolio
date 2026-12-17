"use client";

import { useEffect, useState } from "react";
import { roles } from "@/lib/content";
import { sceneState } from "@/lib/sceneState";

export function Experience() {
  const [active, setActive] = useState(roles[0].id);

  useEffect(() => {
    const cards = roles
      .map((role) => document.getElementById(`role-${role.id}`))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id.replace("role-", "");
        sceneState.role = id;
        setActive(id);
      },
      { threshold: [0.45, 0.75], rootMargin: "-15% 0px -25% 0px" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="relative z-10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <p className="kicker">Work</p>
        <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-cream md:text-6xl">
          Experience
        </h2>
        <div className="mt-12 space-y-4">
          {roles.map((role) => {
            const on = active === role.id;
            return (
              <article
                id={`role-${role.id}`}
                key={role.id}
                onMouseEnter={() => {
                  sceneState.role = role.id;
                  setActive(role.id);
                }}
                className={`grid overflow-hidden rounded-[28px] border bg-[#100e0c]/95 transition md:grid-cols-[240px_1fr] ${
                  on ? "border-amber/70" : "border-white/10"
                }`}
              >
                <div
                  className={`relative flex min-h-[200px] items-center justify-center ${
                    role.id === "mentor" || role.id === "graines" ? "bg-transparent" : "bg-white p-8"
                  }`}
                >
                  <img
                    src={role.logo}
                    alt=""
                    className={
                      role.id === "mentor" || role.id === "graines"
                        ? "absolute inset-0 h-full w-full object-cover"
                        : "h-40 w-40 object-contain md:h-48 md:w-48"
                    }
                  />
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-sm tracking-wide text-amber">{role.date}</p>
                  <h3 className="mt-2 font-serif text-3xl leading-tight text-cream md:text-4xl">{role.title}</h3>
                  <p className="mt-2 text-sm text-mist">{role.org}</p>
                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-cream/85">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
