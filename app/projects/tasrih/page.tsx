import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasrih — Salah Gnaoui",
  description:
    "A guided path from Tunisian invoices to a prefilled monthly tax return. 1st place at Hack4Justice, 15,000 DT.",
};

const stats = [
  { value: "1st", label: "Hack4Justice, Challenge A" },
  { value: "15,000 DT", label: "Prize" },
  { value: "5 steps", label: "Document to official PDF" },
  { value: "FR / ع", label: "The flow is bilingual" },
];

const steps = [
  {
    src: "/media/tasrih/screens/04-documents-fiscaux.png",
    title: "Tax documents",
    detail: "CIF and the RNE extract. OCR reads them, and you can correct a field by hand.",
  },
  {
    src: "/media/tasrih/screens/05-verification.png",
    title: "Check what was read",
    detail: "The extracted company, activity, and amounts sit on screen before anything is calculated.",
  },
  {
    src: "/media/tasrih/screens/06-personnel.png",
    title: "Staff",
    detail: "Payslips feed TFP and FOPROLOS. A wholly exporting company is exempt from FOPROLOS.",
  },
  {
    src: "/media/tasrih/screens/07-fatoora.png",
    title: "Fatoora invoices",
    detail: "TEIF XML becomes VAT at 7, 13, or 19%, plus 1 DT stamp duty on each collected invoice.",
  },
  {
    src: "/media/tasrih/screens/08-tej.png",
    title: "Withholding, TEJ",
    detail: "DeclarationsRS XML fills the official withholding table: base times the certificate rate.",
  },
  {
    src: "/media/tasrih/screens/09-declaration.png",
    title: "The monthly return",
    detail: "Taxes that do not apply to the activity are marked not applicable, instead of left blank.",
  },
  {
    src: "/media/tasrih/screens/10-pdf-officiel.png",
    title: "Official PDF",
    detail: "The return is written onto the official form. A payment receipt is generated, pending DGI approval.",
  },
];

export default function TasrihPage() {
  return (
    <main className="min-h-screen bg-ink text-cream">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="/#projects" className="text-sm text-cream/80 transition hover:text-cream">
          ← Projects
        </a>
        <a
          href="https://github.com/SalahG005/Tasrih"
          className="rounded-full border border-amber/70 px-3 py-1.5 text-sm text-amber transition hover:bg-amber hover:text-ink"
        >
          GitHub
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex items-center justify-center rounded-[28px] bg-white px-8 py-10">
          <img src="/media/tasrih/cover.png" alt="Tasrih" className="h-auto w-full max-w-3xl" />
        </div>

        <p className="kicker mt-12">Tasrih · 2026 · Hack4Justice</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          From your invoices to your tax return.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80">
          Tasrih takes what a Tunisian company already has — CIF, RNE, Fatoora invoices, TEJ certificates, payslips —
          and prefills the monthly return. You review it, then export the official form. 1st place at Hack4Justice,
          Challenge A.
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
          src="/media/tasrih/prize.jpg"
          alt="Tasrih team with the Hack4Justice cheque for 15,000 DT"
          className="mt-10 w-full rounded-[28px]"
        />

        <section className="mt-20">
          <p className="kicker">Demo</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">The filing, start to finish.</h2>
          <video
            className="mt-8 w-full rounded-[28px] bg-black"
            controls
            playsInline
            preload="metadata"
            src="/media/tasrih/demo.mp4"
          />
        </section>

        <section className="mt-20">
          <p className="kicker">The product</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Five steps. One return.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
            React and TypeScript on the front. FastAPI behind it. OCR on CIF, RNE, and payslips. TEIF and TEJ come in as XML, so those amounts are not typed twice. A bilingual assistant can talk the filer through it. On the administration side, a risk check compares turnover with the invoices and flags a drop that does not add up.
          </p>
          <img
            src="/media/tasrih/screens/03-cinq-etapes.png"
            alt="The five steps of a Tasrih filing"
            className="mt-8 w-full rounded-[28px] border border-white/10"
          />
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <img src="/media/tasrih/screens/01-landing.png" alt="Tasrih landing" className="w-full rounded-[28px] border border-white/10" />
            <img src="/media/tasrih/screens/02-pitch.png" alt="Why Tasrih" className="w-full rounded-[28px] border border-white/10" />
          </div>
        </section>

        <section className="mt-20">
          <p className="kicker">Walkthrough</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">What the filer actually sees.</h2>
          <div className="mt-8 grid gap-4">
            {steps.map((step, index) => (
              <figure key={step.src} className="overflow-hidden rounded-[28px] border border-white/10 bg-panel">
                <img src={step.src} alt="" className="w-full" />
                <figcaption className="p-5">
                  <p className="text-sm tracking-wide text-amber">0{index + 1}</p>
                  <p className="mt-2 font-serif text-2xl text-cream">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{step.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <a
          href="https://github.com/SalahG005/Tasrih"
          className="mt-12 inline-flex rounded-full border border-amber/70 px-5 py-2.5 text-sm text-amber transition hover:bg-amber hover:text-ink"
        >
          Read the repository
        </a>
      </div>
    </main>
  );
}
