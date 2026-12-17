import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BoviTech — Salah Gnaoui",
  description:
    "Multimodal cattle monitoring. A collar, the barn, and the cow’s voice feed six models and a phone the farmer actually opens.",
};

const shots = [
  { src: "/media/bovitech/app/01-welcome.png", caption: "Welcome" },
  { src: "/media/bovitech/app/02-login.png", caption: "Sign in" },
  { src: "/media/bovitech/app/03-home-overview.png", caption: "Weather and the day’s numbers" },
  { src: "/media/bovitech/app/04-home-production.png", caption: "Milk, seven days" },
  { src: "/media/bovitech/app/05-herd.png", caption: "The herd" },
  { src: "/media/bovitech/app/06-add-cow.png", caption: "Register a cow" },
  { src: "/media/bovitech/app/07-cow-detail-summary.png", caption: "Health" },
  { src: "/media/bovitech/app/08-cow-detail-activity.png", caption: "Activity" },
  { src: "/media/bovitech/app/09-parle-moi-vocal.png", caption: "Parle-moi, the voice model" },
];

const models = [
  {
    src: "/media/bovitech/models/behaviour.jpg",
    title: "Behavior",
    detail: "Random Forest on 124 collar features. Seven classes, every second. 82.6% accuracy.",
  },
  {
    src: "/media/bovitech/models/milk-yield.jpg",
    title: "Milk yield",
    detail: "XGBoost on 18 features: behavior, temperature, THI, days in milk, and history. R² 0.95, MAPE 2.6%.",
  },
  {
    src: "/media/bovitech/models/stress.jpg",
    title: "Stress",
    detail: "A BiLSTM with cross-attention on THI, neck temperature, and lying time. 86.8%, about two hours ahead.",
  },
  {
    src: "/media/bovitech/models/illness.jpg",
    title: "Illness",
    detail: "A reinforcement-learning agent on a 34-value state. Healthy, at-risk, or ill. 96.9%, explained with SHAP.",
  },
  {
    src: "/media/bovitech/models/audio.jpg",
    title: "Voice",
    detail: "A CNN on a mel-spectrogram. Cough, estrus, food, or normal.",
  },
  {
    src: "/media/bovitech/models/gps-tracking.jpg",
    title: "Herd tracking",
    detail: "An LSTM on the GPS trail. It flags a route that leaves the zone.",
  },
  {
    src: "/media/bovitech/models/chatbot.jpg",
    title: "Assistant",
    detail: "Questions and alert summaries on one branch. A vision branch reads a behavior image at 87.17%.",
  },
];

const stats = [
  { value: "82.6%", label: "Behavior, 7 classes" },
  { value: "0.95", label: "Milk yield, R²" },
  { value: "86.8%", label: "Stress, ~2 hours ahead" },
  { value: "96.9%", label: "Illness, with SHAP" },
];

export default function BoviTechPage() {
  return (
    <main className="min-h-screen bg-ink text-cream">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="/#projects" className="text-sm text-cream/80 transition hover:text-cream">
          ← Projects
        </a>
        <a
          href="https://github.com/SalahG005/BoviTech"
          className="rounded-full border border-amber/70 px-3 py-1.5 text-sm text-amber transition hover:bg-amber hover:text-ink"
        >
          GitHub
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex h-56 items-center justify-center rounded-[28px] bg-[#011208]">
          <img src="/media/bovitech/cover.png" alt="BoviTech" className="h-32 w-auto object-contain" />
        </div>

        <p className="kicker mt-12">BoviTech · 2026 · ESPRIT</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Bridging the field and AI.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80">
          BoviTech watches a herd from the collar, the barn, and the cow’s own voice. Six models share one API.
          The person on the farm opens a phone: health, milk, stress, and an alert they can check.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-panel px-4 py-5">
              <dt className="font-serif text-3xl text-amber">{stat.value}</dt>
              <dd className="mt-2 text-sm leading-snug text-mist">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <img
          src="/media/bovitech/poster.png"
          alt="BoviTech — Bridging the field and AI"
          className="mt-10 w-full rounded-[28px]"
        />

        <section className="mt-20">
          <p className="kicker">The phone</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">What the farmer opens.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
            Welcome, the herd, a cow, then her voice. Built with Expo and React Native, pointed at the inference API on the farm PC.
          </p>
          <div className="mt-8 flex gap-4 overflow-x-auto pb-4">
            {shots.map((shot) => (
              <figure key={shot.src} className="w-52 shrink-0">
                <img src={shot.src} alt={shot.caption} className="w-full rounded-[28px] border border-white/10" />
                <figcaption className="mt-3 text-sm text-mist">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <p className="kicker">The models</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Each signal gets its own model.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {models.map((model) => (
              <figure key={model.src} className="overflow-hidden rounded-[28px] border border-white/10 bg-panel">
                <img src={model.src} alt="" className="w-full" />
                <figcaption className="p-5">
                  <p className="font-serif text-2xl text-cream">{model.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{model.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <p className="kicker">The pipeline</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Six models, one path to the phone.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
            Sensors come in together. Behavior feeds milk and stress. Estrus and illness wait for those answers, then one API stores the day for each cow. The phone reads that API.
          </p>
          <img
            src="/media/bovitech/models/unified-pipeline.jpg"
            alt="BoviTech unified pipeline, from sensors to the React Native app"
            className="mt-8 w-full rounded-[28px]"
          />
        </section>

        <a
          href="https://github.com/SalahG005/BoviTech"
          className="mt-12 inline-flex rounded-full border border-amber/70 px-5 py-2.5 text-sm text-amber transition hover:bg-amber hover:text-ink"
        >
          Read the repository
        </a>
      </div>
    </main>
  );
}
