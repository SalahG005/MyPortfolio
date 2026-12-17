"use client";

import { useState } from "react";
import { skillGroups } from "@/lib/content";
import { sceneState } from "@/lib/sceneState";

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  function enter(group: string, skill: string) {
    sceneState.category = group;
    sceneState.skill = `${group}:${skill}`;
    setActive(`${group}:${skill}`);
  }

  function leave() {
    sceneState.category = null;
    sceneState.skill = null;
    setActive(null);
  }

  return (
    <section id="skills" className="relative z-10 bg-ink/50">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <p className="kicker">Skills</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-cream md:text-6xl">
          Hover a skill. The graph answers.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="rounded-3xl border border-white/10 bg-ink/75 p-6">
              <h3 className="font-serif text-2xl text-cream">{group.label}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const id = `${group.id}:${item.id}`;
                  const on = active === id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => enter(group.id, item.id)}
                      onMouseLeave={leave}
                      onFocus={() => enter(group.id, item.id)}
                      onBlur={leave}
                      className={`rounded-full border px-3 py-1.5 text-sm transition ${
                        on ? "border-amber bg-amber text-ink" : "border-white/15 text-cream/85 hover:border-amber/60"
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
