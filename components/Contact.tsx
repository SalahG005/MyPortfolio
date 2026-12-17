"use client";

import { profile } from "@/lib/content";

export function Contact() {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const from = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const body = `${message}\n\n— ${name}\n${from}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="relative z-10">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-28 md:grid-cols-2 md:px-8">
        <div>
          <p className="kicker">Contact</p>
          <h2 className="mt-4 font-serif text-5xl leading-[0.95] text-cream md:text-7xl">
            Say hello.
          </h2>
          <p className="mt-5 max-w-md text-cream/80">
            Internship, a build, or a team that needs someone who will actually ship it.
          </p>
          <div className="mt-8 space-y-2 text-sm">
            <a className="block text-amber" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="block text-cream/80" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              {profile.phone}
            </a>
            <a className="block text-cream/80" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="block text-cream/80" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
        <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-ink/75 p-6">
          <label className="block text-xs tracking-[0.18em] text-mist" htmlFor="name">
            NAME
          </label>
          <input id="name" name="name" required className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-cream outline-none focus:border-amber" />
          <label className="mt-6 block text-xs tracking-[0.18em] text-mist" htmlFor="email">
            EMAIL
          </label>
          <input id="email" name="email" type="email" required className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-cream outline-none focus:border-amber" />
          <label className="mt-6 block text-xs tracking-[0.18em] text-mist" htmlFor="message">
            MESSAGE
          </label>
          <textarea id="message" name="message" required rows={4} className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2 text-cream outline-none focus:border-amber" />
          <button type="submit" className="mt-8 rounded-full bg-amber px-5 py-2.5 text-sm font-medium text-ink">
            Send
          </button>
        </form>
      </div>
      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs tracking-[0.18em] text-mist">
        {profile.name} · {profile.location}
      </footer>
    </section>
  );
}
