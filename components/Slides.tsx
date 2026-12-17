"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type Slide = {
  key: string;
  image: string;
  title: string;
  detail: string;
  body?: string;
  frame: "photo" | "paper" | "portrait";
  href?: string;
  external?: string;
  linkLabel?: string;
};

export function Slides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [height, setHeight] = useState<number>();
  const frames = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused || slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  useLayoutEffect(() => {
    const frame = frames.current[index];
    if (!frame) return;
    const measure = () => setHeight(frame.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [index, slides]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="overflow-hidden rounded-[28px] border border-white/10 bg-panel transition-[height] duration-700 ease-out" style={height ? { height } : undefined}>
        <div className="flex w-full items-start transition-transform duration-700 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, slideIndex) => (
            <figure
              key={slide.key}
              ref={(node) => {
                frames.current[slideIndex] = node;
              }}
              className="w-full min-w-full shrink-0"
            >
              <div
                className={
                  slide.frame === "photo"
                    ? "bg-black"
                    : slide.frame === "portrait"
                      ? "bg-white"
                      : "flex h-72 items-center justify-center bg-white sm:h-96"
                }
              >
                <img
                  src={slide.image}
                  alt=""
                  className={
                    slide.frame === "paper" ? "max-h-full w-full object-contain" : "h-auto w-full"
                  }
                />
              </div>
              <figcaption className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-serif text-2xl text-cream">{slide.title}</p>
                  <p className="mt-1 text-sm text-mist">{slide.detail}</p>
                  {slide.body ? <p className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-cream/80">{slide.body}</p> : null}
                </div>
                {slide.href || slide.external ? (
                  <div className="flex gap-4 text-sm text-amber">
                    {slide.href ? (
                      <a href={slide.href} target="_blank" rel="noreferrer">
                        PDF
                      </a>
                    ) : null}
                    {slide.external ? (
                      <a href={slide.external} target="_blank" rel="noreferrer">
                        {slide.linkLabel ?? "Verify"}
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {slides.map((slide, dot) => (
            <button
              key={slide.key}
              type="button"
              aria-label={slide.title}
              onClick={() => go(dot)}
              className={`h-1.5 rounded-full transition-all ${dot === index ? "w-8 bg-amber" : "w-3 bg-white/25"}`}
            />
          ))}
        </div>
        <div className="flex gap-2 text-sm text-cream">
          <button type="button" onClick={() => go(index - 1)} className="rounded-full border border-white/15 px-3 py-1" aria-label="Previous">
            Prev
          </button>
          <button type="button" onClick={() => go(index + 1)} className="rounded-full border border-white/15 px-3 py-1" aria-label="Next">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
