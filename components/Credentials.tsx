import { awards, certificates } from "@/lib/content";
import { Slides, type Slide } from "@/components/Slides";

const achievements: Slide[] = awards.map((award) => ({
  key: award.title,
  image: award.image,
  title: award.title,
  detail: award.detail,
  body: "body" in award ? award.body : undefined,
  external: "href" in award ? award.href : undefined,
  linkLabel: "href" in award ? "NOPALEER" : undefined,
  frame: "photo",
}));

const papers: Slide[] = certificates.map((cert) => ({
  key: cert.id,
  image: cert.image,
  title: cert.title,
  detail: `${cert.issuer} · ${cert.date}`,
  frame: cert.issuer === "NVIDIA" ? "portrait" : "paper",
  href: cert.href,
  external: cert.external,
}));

export function Credentials() {
  return (
    <section id="credentials" className="relative z-10 bg-ink/70">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <p className="kicker">Achievements</p>
        <h2 className="mt-4 font-serif text-4xl text-cream md:text-6xl">Prizes.</h2>
        <div className="mt-10">
          <Slides slides={achievements} />
        </div>

        <p className="kicker mt-20">Certificates</p>
        <h2 className="mt-4 font-serif text-4xl text-cream md:text-6xl">Certificates.</h2>
        <div className="mt-10">
          <Slides slides={papers} />
        </div>
      </div>
    </section>
  );
}
