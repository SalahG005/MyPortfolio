import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "COLAB — Salah Gnaoui",
  description:
    "End-of-studies platform for brands and content creators, built at ACCESS with Bechir Guerriche. Briefs, campaigns, and a creator score out of 100.",
};

const stats = [
  { value: "/100", label: "On every creator profile" },
  { value: "3", label: "Sprints, Feb — May 2025" },
  { value: "40 / 60", label: "Numbers, then the captions" },
  { value: "ACCESS", label: "Internship, with Bechir Guerriche" },
];

const screens = [
  {
    src: "/media/colab/p62-0.png",
    title: "Discover creators",
    detail: "A brand searches by name, bio, or category. Each card shows followers and the score.",
  },
  {
    src: "/media/colab/brief-c.png",
    title: "The brand’s briefs",
    detail: "A brief is the campaign ask: the idea, the deadline, the budget, and the kind of creator.",
  },
  {
    src: "/media/colab/brief-a.png",
    title: "Writing a brief",
    detail: "Title, description, deadline, deliverables, budget, then a file if the brand has one.",
  },
  {
    src: "/media/colab/campaigns.png",
    title: "The creator’s side",
    detail: "Follower counts sit next to the score. Campaigns show whether the brand approved them.",
  },
  {
    src: "/media/colab/campaign-detail.png",
    title: "One campaign",
    detail: "The creator’s pitch, the brand’s requirements, the deliverables, and the tags, in one view.",
  },
  {
    src: "/media/colab/discover.png",
    title: "Administration",
    detail: "Briefs, campaigns, creators, and advertisers, with a status an admin can change.",
  },
];

const quantitative = [
  { pts: "15", label: "Audience", detail: "Followers, growth, and follower quality, set against a benchmark." },
  { pts: "15", label: "Engagement", detail: "Likes and comments per post, divided by followers." },
  { pts: "10", label: "Regularity", detail: "How often they post, and whether the rhythm stays steady." },
];

const qualitative = [
  { pts: "20", label: "Content", detail: "Editing, creativity, light, sound, and whether the story holds." },
  { pts: "15", label: "Expertise", detail: "Knowledge of the niche, collaborations, and credibility." },
  { pts: "15", label: "Influence", detail: "The kind of comments they draw, and whether people act on them." },
  { pts: "10", label: "Professionalism", detail: "A consistent look, a clear message, and a profile a brand can work with." },
];

export default function ColabPage() {
  return (
    <main className="min-h-screen bg-ink text-cream">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="/#projects" className="text-sm text-cream/80 transition hover:text-cream">
          ← Projects
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex items-center justify-center rounded-[28px] bg-white px-8 py-10">
          <img src="/media/colab/cover.jpg" alt="COLAB" className="h-auto w-full max-w-3xl" />
        </div>

        <p className="kicker mt-12">COLAB · 2025 · End of studies</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          A brief, a campaign, and a score.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80">
          COLAB is the graduation project Salah built with Bechir Guerriche at ACCESS, from 29 January to 31 May 2025.
          A brand posts a brief. A creator answers with a campaign. The profile carries a score out of 100, so the choice
          is not a spreadsheet and a group chat.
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
          <p className="kicker">The platform</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">What each side opens.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
            React and Vite on the front. Node.js and Express behind it. MongoDB for the records. Cloudinary for the media.
            Three sprints of about four weeks: accounts, then briefs, then campaigns and the score.
          </p>
          <div className="mt-8 grid gap-4">
            {screens.map((screen) => (
              <figure key={screen.src} className="overflow-hidden rounded-[28px] border border-white/10 bg-panel">
                <img src={screen.src} alt="" className="w-full bg-white" />
                <figcaption className="p-5">
                  <p className="font-serif text-2xl text-cream">{screen.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{screen.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <p className="kicker">The score</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">Forty points from the numbers. Sixty from the words.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
            A Node service reads a public Instagram profile: followers, likes, comments, captions, and how often they post.
            No login. The first 40 points are those numbers. The other 60 are a reading of the captions with GPT-3.5, prompted in French.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {quantitative.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-panel p-5">
                <p className="font-serif text-3xl text-amber">{item.pts}</p>
                <p className="mt-2 font-serif text-2xl text-cream">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {qualitative.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-panel p-5">
                <p className="font-serif text-3xl text-amber">{item.pts}</p>
                <p className="mt-2 font-serif text-2xl text-cream">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
