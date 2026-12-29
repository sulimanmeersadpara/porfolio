import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { builtProjects, developerProfile } from "../data/portfolioData";

// Shared case study layout. Title, stack, image, links and highlights come from
// builtProjects; each page passes in its own story.
export default function CaseStudy({
  projectId,
  intro,
  storyTitle,
  steps,
  image,
  previewTitle,
  children,
}) {
  const index = builtProjects.findIndex((item) => item.id === projectId);
  const project = builtProjects[index];
  const next = builtProjects[(index + 1) % builtProjects.length];
  const preview = image ?? project.image;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-void">
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link href="/#projects" className="text-link">
            <FaArrowLeft aria-hidden="true" className="text-sm text-cyan" /> All projects
          </Link>
          <Link href="/" className="hidden min-h-11 items-center font-semibold tracking-tight hover:text-cyan sm:inline-flex">
            {developerProfile.shortName}
          </Link>
        </div>
      </header>

      <main>
        <section className="shell pt-14 lg:pt-24">
          <p className="text-[17px] text-brand-soft">{project.category}</p>
          <h1 className="mt-4 max-w-6xl text-[clamp(2.6rem,7.4vw,6.75rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-white">
            {project.title}
          </h1>
          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <p className="lead">{intro}</p>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-8"
              >
                View live project <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
              </a>
            </div>
            <dl className="grid content-start gap-5 text-[17px]">
              <div className="border-t border-line pt-4">
                <dt className="text-[15px] text-muted">Role</dt>
                <dd className="mt-1 font-medium">{project.role}</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-[15px] text-muted">Stack</dt>
                <dd className="mt-1 font-medium">{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="shell mt-14 lg:mt-20">
          <Image
            src={preview}
            alt={previewTitle}
            width={1920}
            height={880}
            preload
            quality={90}
            sizes="(max-width: 1400px) 100vw, 1300px"
            className="aspect-[1920/880] h-auto w-full rounded-2xl border border-line object-cover object-top"
          />
          <p className="mt-4 text-[15px] text-muted">{previewTitle}</p>
        </div>

        <section className="shell section">
          <h2 className="title-xl max-w-5xl">{storyTitle}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16">
            {steps.map((step) => (
              <li key={step.title} className="border-t-2 border-brand pt-5">
                <h3 className="text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-surface py-16 lg:py-24">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr]">
            <h2 className="title-lg">What I delivered</h2>
            <ul className="divide-y divide-line border-y border-line">
              {project.highlights.map((item) => (
                <li key={item} className="py-5 text-[clamp(1.1rem,1.7vw,1.4rem)] leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {children}

        <Link
          href={next.caseStudyUrl}
          className="block bg-surface transition-colors hover:bg-raised"
        >
          <div className="shell flex items-end justify-between gap-6 py-14 lg:py-20">
            <div>
              <p className="text-[17px] text-cyan">Next project</p>
              <p className="title-xl mt-3">{next.title}</p>
            </div>
            <FaArrowRight aria-hidden="true" className="mb-2 shrink-0 text-3xl lg:text-5xl" />
          </div>
        </Link>
      </main>
    </>
  );
}