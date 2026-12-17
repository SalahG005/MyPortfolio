import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guidini — Salah Gnaoui",
  description:
    "Health claims, simplified. Team Git Commit, 3rd at MutualHack. An insurer tailors the app and launches in weeks.",
};

const stats = [
  { value: "3rd", label: "MutualHack, of 1,600+" },
  { value: "5,000 DT", label: "MAE Assurances" },
  { value: "4 steps", label: "API, modules, brand, launch" },
  { value: "Weeks", label: "Not months of development" },
];

const steps = [
  { n: "01", title: "Integrate", detail: "The insurer connects the API or the SDK." },
  { n: "02", title: "Choose", detail: "They pick the functionalities they actually need." },
  { n: "03", title: "Brand", detail: "Branding and workflows follow the company, not a generic template." },
  { n: "04", title: "Launch", detail: "The app goes live in weeks. A new feature after that is days, not another build." },
];

const team = [
  { name: "Ghassen Maiza", role: "Cyber security" },
  { name: "Salma Azzouzi", role: "Data analyst" },
  { name: "Wael Hajji", role: "UX / UI" },
  { name: "Salah Gnaoui", role: "Web" },
  { name: "Mohamed Charrada", role: "Finance" },
];

export default function GuidiniPage() {
  return (
    <main className="min-h-screen bg-ink text-cream">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="/#projects" className="text-sm text-cream/80 transition hover:text-cream">
          ← Projects
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex items-center justify-center rounded-[28px] bg-white px-8 py-10">
          <img src="/media/guidini/cover.png" alt="Guidini" className="h-auto w-full max-w-xl" />
        </div>

        <p className="kicker mt-12">Guidini · 2025 · MutualHack</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Health claims, simplified. Checked. Guided.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80">
          Guidini is Team Git Commit’s answer to a claim people avoid because the form is a chore. An insurer does not
          commission a new app. They pick the modules, set their branding, and launch. 3rd place at MutualHack, 5,000 DT,
          with MAE Assurances.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-panel px-4 py-5">
              <dt className="font-serif text-3xl text-amber">{stat.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-mist">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-20">
          <p className="kicker">Demo</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">The pitch.</h2>
          <video
            className="mt-8 w-full rounded-[28px] bg-black"
            controls
            playsInline
            preload="metadata"
            src="/media/guidini/demo.mp4"
          />
        </section>

        <section className="mt-20">
          <p className="kicker">The problem</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">People skip the claim.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-panel p-5">
              <p className="font-serif text-3xl text-amber">&lt;70%</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">Satisfaction with the way claims work today.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-panel p-5">
              <p className="font-serif text-3xl text-amber">1 in 4</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">Avoid a claim because the process is a hassle.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-panel p-5">
              <p className="font-serif text-3xl text-amber">64%</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">Turnover. The cost of a process people give up on.</p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <p className="kicker">How it ships</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Four steps. Then it is their app.</h2>
          <img
            src="/media/guidini/slide-07.png"
            alt="Guidini makes insurance apps, tailored your way"
            className="mt-8 w-full rounded-[28px]"
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {steps.map((step) => (
              <div key={step.n} className="rounded-2xl border border-white/10 bg-panel p-5">
                <p className="text-sm tracking-wide text-amber">{step.n}</p>
                <p className="mt-2 font-serif text-2xl text-cream">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{step.detail}</p>
              </div>
            ))}
          </div>
          <img
            src="/media/guidini/slide-08.png"
            alt="Four steps from the API to launch"
            className="mt-4 w-full rounded-[28px]"
          />
        </section>

        <section className="mt-20">
          <p className="kicker">Team Git Commit</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Five people, one pitch.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-5">
            {team.map((person) => (
              <div key={person.name} className="rounded-2xl border border-white/10 bg-panel p-4">
                <p className="font-serif text-xl leading-tight text-cream">{person.name}</p>
                <p className="mt-2 text-sm text-mist">{person.role}</p>
              </div>
            ))}
          </div>
          <img
            src="/media/guidini/slide-19.png"
            alt="Guidini team"
            className="mt-4 w-full rounded-[28px]"
          />
        </section>
      </div>
    </main>
  );
}
