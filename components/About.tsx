import { about, profile } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="relative z-10 border-t border-white/10 bg-ink/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[280px_1fr] md:px-8 md:py-28">
        <img
          src="/media/portrait.png"
          alt="Salah Gnaoui"
          className="aspect-[4/5] w-full max-w-xs rounded-2xl object-cover object-top"
        />
        <div>
          <p className="kicker">About</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-cream md:text-5xl">
            {profile.name}
            <span className="mt-2 block text-2xl italic text-amber md:text-3xl">{profile.role}</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-cream/85 md:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 text-sm text-mist">{profile.location}</p>
        </div>
      </div>
    </section>
  );
}
