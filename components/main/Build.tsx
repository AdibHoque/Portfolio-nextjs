import Image from "next/image";
import {SITE} from "@/constants/site";
import {archive, built, featured, type BuiltProject} from "@/constants/projects";

// The screenshot frame. `min-w-0` is load-bearing: a grid item defaults to
// `min-width: auto` and would widen the page to the image's intrinsic width.
export function ProjectShot({
  project,
  sizes,
  priority = false,
}: {
  project: BuiltProject;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-[6px] border border-line bg-petal">
      <Image
        src={project.image}
        alt={`${project.title} home page`}
        width={project.imageWidth}
        height={project.imageHeight}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full object-contain"
      />
    </div>
  );
}

function BuiltWith({project}: {project: BuiltProject}) {
  return (
    <p className="text-[15px] leading-relaxed text-muted">
      Built with <span className="font-semibold text-ink">{project.builtWith.join(", ")}</span>
      <span className="block">{project.technologies.join(", ")}</span>
    </p>
  );
}

function VisitLink({project}: {project: BuiltProject}) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener"
      className="link text-[15px] font-semibold text-ink"
    >
      Visit the site<span className="sr-only"> for {project.title}</span>
    </a>
  );
}

export default function Build() {
  const rest = built.slice(1);

  return (
    <section id="build" aria-labelledby="build-title" className="on-blush">
      <div className="shell py-20 sm:py-28">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="build-title"
            className="title text-[clamp(2.75rem,7vw,5.25rem)] lg:col-span-7"
          >
            {SITE.build.title}
          </h2>
          <p className="max-w-[46ch] font-serif text-lg leading-[1.65] text-ink lg:col-span-5">
            {SITE.build.intro}
          </p>
        </header>

        {/* Featured: the most recent production site. */}
        <article className="mt-14 grid gap-8 border-t border-line pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <ProjectShot
              project={featured}
              sizes="(min-width: 1240px) 760px, (min-width: 1024px) 64vw, 92vw"
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4">
            <h3 className="title text-[2rem] sm:text-[2.5rem]">{featured.title}</h3>
            <p className="max-w-[40ch] font-serif text-lg leading-[1.6]">
              {featured.description}
            </p>
            <BuiltWith project={featured} />
            <div>
              <VisitLink project={featured} />
            </div>
          </div>
        </article>

        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-20">
          {rest.map((p) => (
            <li key={p.title} className="flex min-w-0 flex-col">
              <ProjectShot
                project={p}
                sizes="(min-width: 1240px) 370px, (min-width: 768px) 30vw, 92vw"
              />
              <h3 className="title mt-6 text-2xl">{p.title}</h3>
              <p className="mt-3 font-serif text-[17px] leading-[1.6]">{p.description}</p>
              <div className="mt-4">
                <BuiltWith project={p} />
              </div>
              <div className="mt-4">
                <VisitLink project={p} />
              </div>
            </li>
          ))}
        </ul>

        {/* The hand-coded years, as a plain list. */}
        <div className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="title text-[2rem]">{SITE.build.archiveTitle}</h3>
            <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-muted">
              {SITE.build.archiveIntro}
            </p>
          </div>

          <ul className="border-t border-line lg:col-span-8">
            {archive.map((p) => (
              <li
                key={p.title}
                className="grid gap-x-6 gap-y-1.5 border-b border-line py-5 sm:grid-cols-[11rem_1fr_auto]"
              >
                <h4 className="text-[17px] font-semibold">{p.title}</h4>
                <div className="text-[15px] leading-relaxed">
                  <p>{p.description}</p>
                  <p className="text-muted">{p.technologies.join(", ")}</p>
                </div>
                <p className="flex gap-5 text-[15px] sm:justify-end">
                  <a href={p.link} target="_blank" rel="noopener" className="link">
                    Live<span className="sr-only"> site for {p.title}</span>
                  </a>
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener" className="link">
                      Code<span className="sr-only"> for {p.title}</span>
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
