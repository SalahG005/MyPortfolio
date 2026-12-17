import { projects, type Project } from "@/lib/content";

function CardBody({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <>
      {project.image ? (
        <div
          className={
            project.mark
              ? "flex h-48 items-center justify-center"
              : featured
                ? "bg-black"
                : project.fit === "contain"
                  ? "flex items-center justify-center bg-[#14110e] py-6"
                  : "h-64 bg-black"
          }
          style={project.mark ? { backgroundColor: project.mark } : undefined}
        >
          <img
            src={project.image}
            alt=""
            className={
              project.mark
                ? "h-32 w-auto max-w-[80%] object-contain"
                : featured
                  ? "h-auto w-full"
                  : project.fit === "contain"
                    ? "max-h-80 max-w-full object-contain"
                    : "h-full w-full object-cover"
            }
          />
        </div>
      ) : (
        <div className="flex h-40 items-end bg-gradient-to-br from-[#2a2118] to-[#120f0c] p-6">
          <span className="font-serif text-4xl italic text-amber">{project.year}</span>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-3xl text-cream">{project.name}</h3>
          <span className="text-sm text-mist">{project.year}</span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/80">{project.summary}</p>
        <ul className={featured ? "mt-4 flex flex-wrap gap-2" : "mt-4 space-y-1.5 text-sm text-mist"}>
          {project.details.map((detail) => (
            <li
              key={detail}
              className={featured ? "rounded-full border border-white/10 px-3 py-1 text-xs text-cream/80" : undefined}
            >
              {detail}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] tracking-wide text-cream/70">
              {tag}
            </span>
          ))}
          {featured ? <span className="ml-auto text-sm text-amber">Open the project</span> : null}
        </div>
      </div>
    </>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative z-10 bg-ink/55">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <p className="kicker">Projects</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-cream md:text-6xl">
          Projects with a person on the other end.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const featured = Boolean(project.href);
            const className = `overflow-hidden rounded-3xl border border-white/10 bg-panel/90 ${featured ? "group transition hover:border-amber/70 md:col-span-2" : ""}`;
            return featured ? (
              <a key={project.id} href={project.href} className={className}>
                <CardBody project={project} featured />
              </a>
            ) : (
              <article key={project.id} className={className}>
                <CardBody project={project} featured={false} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
