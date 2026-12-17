import { education } from "@/lib/content";

export function Study() {
  return (
    <section id="study" className="relative z-10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <p className="kicker">Study</p>
        <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-cream md:text-6xl">Education</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <article key={item.id} className="flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#100e0c]/95">
              <div className="flex h-36 items-center justify-center bg-white px-6 md:h-40">
                <img
                  src={item.logo}
                  alt=""
                  className={item.wide ? "h-16 w-full max-w-xs object-contain" : "h-28 w-28 object-contain"}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm tracking-wide text-amber">{item.date}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-cream md:text-3xl">{item.program}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist">{item.school}</p>
                {item.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-cream/85">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
