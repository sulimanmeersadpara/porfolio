import Image from "next/image";
import {
  FaArrowRight,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import {
  developerProfile as me,
  engineeringProcess,
  journeyMilestones,
  navigationSections,
  skillCategories,
} from "../data/portfolioData";
import CopyEmail from "./CopyEmail";
import Navbar from "./Navbar";
import ProjectGrid from "./ProjectGrid";
import SkillIcon from "./SkillIcon";
import SmoothScroll from "./SmoothScroll";

// Cards of similar length share a row, so none is left half empty
const skillLayout = [
  ["backend", "xl:col-span-4"],
  ["frontend", "xl:col-span-4"],
  ["databases", "xl:col-span-4"],
  ["hosting", "xl:col-span-7"],
  ["auth", "xl:col-span-5"],
  ["tools", "xl:col-span-6"],
  ["ai", "md:max-xl:col-span-2 xl:col-span-6"],
].map(([id, span]) => ({ category: skillCategories.find((item) => item.id === id), span }));

const heroStack = [
  "Python",
  "Django",
  "FastAPI",
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL",
  "Docker",
  "Cloudflare",
  "Hostinger",
  "Vercel",
];

export default function PortfolioExperience() {
  return (
    <>
      <SmoothScroll />
      <Navbar />

      <main>
        {/* Hero: text and photo sit side by side, so the photo is never cropped or covered */}
        <section id="home" className="hero-glow">
          <div className="shell grid items-center gap-x-14 gap-y-10 pb-14 pt-6 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[0.75fr_1.25fr] lg:py-10">
            <div className="max-lg:order-last">
              <p className="flex items-center gap-3 text-[15px] text-emerald">
                <span className="size-2 shrink-0 rounded-full bg-emerald" />
                {me.status}
              </p>
              <h1 className="mt-5 text-[clamp(2.7rem,4.7vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
                Muhammad <span className="block">Suliman Meer</span>
              </h1>
              <p className="mt-5 text-[clamp(1.1rem,1.6vw,1.5rem)] font-medium tracking-tight text-balance text-cyan">
                {me.role}, building websites end to end
              </p>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">{me.heroIntro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-primary max-sm:flex-1 max-sm:px-4">
                  View my work <FaArrowRight aria-hidden="true" className="text-sm" />
                </a>
                <a
                  href={me.cvPath}
                  download="SulimanMeerCV.pdf"
                  className="btn btn-ghost max-sm:flex-1 max-sm:px-4"
                >
                  <FaDownload aria-hidden="true" className="text-sm" /> Download CV
                </a>
              </div>
            </div>

            <div className="hero-frame">
              <Image
                src="/hero-workspace.webp"
                alt="Developer writing Django code at a dual-monitor desk, with tech logos glowing on the wall and a city skyline at night"
                width={1672}
                height={941}
                preload
                quality={90}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-auto w-full"
              />
              <ul className="grid grid-cols-2 gap-x-2 gap-y-4 border-t border-line p-4 min-[380px]:grid-cols-3 sm:grid-cols-6 sm:p-5 lg:grid-cols-4 xl:grid-cols-6">
                {heroStack.map((name) => (
                  <li key={name} className="flex items-center gap-2 whitespace-nowrap text-[12px] font-medium sm:text-[13px]">
                    <SkillIcon name={name} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="projects" className="section border-t border-line">
          <div className="shell">
            <h2 data-reveal className="title-xl">
              All my projects in one place
            </h2>
            <ProjectGrid />
          </div>
        </section>

        {/* Expertise */}
        <section id="skills" className="section border-t border-line">
          <div className="shell">
            <h2 data-reveal className="title-xl max-w-5xl">
              Every part of your website, handled end to end on these stacks
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 xl:grid-cols-12">
              {skillLayout.map(({ category, span }) => (
                <div key={category.id} className={`card p-6 lg:p-8 ${span}`}>
                  <h3 className="text-2xl font-semibold tracking-tight">{category.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{category.subtitle}</p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2.5 rounded-xl bg-raised px-3.5 py-2.5 text-[15px] font-medium"
                      >
                        <SkillIcon name={item} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section border-t border-line bg-surface">
          <div className="shell">
            <h2 data-reveal className="title-xl max-w-5xl">
              From Computer Science foundations to international client delivery
            </h2>

            <ol className="mt-14 border-b border-line lg:mt-20">
              {journeyMilestones.map((item, index) => (
                <li
                  key={item.id}
                  data-reveal
                  className="grid gap-x-12 gap-y-6 border-t border-line py-10 lg:grid-cols-[1fr_1.7fr] lg:py-14"
                >
                  <div>
                    <p
                      className={`text-2xl font-medium tracking-tight ${
                        index === 0 ? "text-emerald" : "text-cyan"
                      }`}
                    >
                      {item.period}
                    </p>
                    <p className="mt-2 text-[15px] text-muted">{item.location}</p>
                  </div>
                  <div>
                    <h3 className="title-lg">{item.organization}</h3>
                    <p className="mt-2 text-lg text-brand-soft">{item.role}</p>
                    <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-muted">
                      {item.summary}
                    </p>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-[16px] leading-snug">
                          <span
                            aria-hidden="true"
                            className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-brand"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-[15px] text-muted">{item.tags.join(", ")}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 data-reveal className="title-lg mt-20 lg:mt-28">
              How I work
            </h3>
            <ol data-reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringProcess.map((step, index) => (
                <li key={step.step} className="rounded-2xl bg-raised p-6">
                  <h4 className="text-xl font-semibold tracking-tight">
                    {index + 1}. {step.title}
                  </h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section border-t border-line">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div data-reveal className="frame !rounded-3xl">
                <Image
                  src="/portrait-skills.webp"
                  alt="Muhammad Suliman Meer at a laptop, beside a list of backend, frontend, database and hosting skills"
                  width={1214}
                  height={830}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="h-auto w-full"
                />
              </div>
              <div data-reveal>
                <h2 className="title-lg !text-[clamp(2rem,3.8vw,3.4rem)]">{me.aboutHeadline}</h2>
                <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-muted">
                  {me.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <dl className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
                  <div>
                    <dt className="text-[15px] text-brand-soft">Education</dt>
                    <dd className="mt-1 text-lg font-semibold">{me.education.degree}</dd>
                    <dd className="text-[15px] text-muted">
                      {me.education.institution}, {me.education.period}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] text-brand-soft">Final year project</dt>
                    <dd className="mt-1 text-lg font-semibold">{me.education.fypTitle}</dd>
                    <dd className="text-[15px] text-muted">{me.education.fypDetail}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 xl:grid-cols-5">
              {me.identityShards.map((strength) => (
                <li key={strength.id} className="card p-6 sm:max-xl:last:col-span-2">
                  <h3 className="text-lg font-semibold tracking-tight">{strength.label}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{strength.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative isolate overflow-hidden border-t border-line">
          {/* Lahore skyline: behind the text on desktop, its own full image on smaller screens */}
          <div className="relative lg:flex lg:min-h-[max(560px,37vw)] lg:items-center">
            <div className="shell relative z-10 pb-10 pt-20 lg:py-20">
              <h2 className="title-xl">
                Let&apos;s build your <span className="lg:block">next product</span>
              </h2>
              <p className="mt-6 max-w-lg text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-ink">
                Open to full-stack roles, backend and frontend builds, existing codebase takeovers,
                and Hostinger, Cloudflare or SiteGround deployments.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={me.emailHref} className="btn btn-primary">
                  <FaEnvelope aria-hidden="true" /> Send email
                </a>
                <CopyEmail email={me.email} className="btn btn-ghost cursor-pointer bg-void" />
                <a href={me.cvPath} download="SulimanMeerCV.pdf" className="btn btn-ghost bg-void">
                  <FaDownload aria-hidden="true" className="text-sm" /> Download CV
                </a>
              </div>
            </div>
            <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src="/57a654de-35ba-47bf-9163-e7a6811d9332.png"
                alt="Minar-e-Pakistan and the Lahore skyline at sunset"
                fill
                quality={90}
                sizes="(max-width: 640px) 220vw, (max-width: 1024px) 140vw, 110vw"
                className="object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-linear-to-r from-void/85 from-25% to-transparent to-60% lg:block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-void to-transparent to-30%"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-b from-void to-transparent to-20% lg:hidden"
              />
            </div>
          </div>

          <div className="shell py-12 lg:py-16">
            <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-[1.25fr_0.9fr_1.25fr_1fr]">
              <div>
                <dt className="text-[15px] text-muted">Email</dt>
                <dd>
                  <a
                    href={me.emailHref}
                    className="inline-flex min-h-11 items-center text-[17px] font-semibold [overflow-wrap:anywhere] hover:text-cyan"
                  >
                    {me.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[15px] text-muted">Phone and WhatsApp</dt>
                <dd>
                  <a
                    href={me.phoneHref}
                    className="inline-flex min-h-11 items-center gap-3 text-[17px] font-semibold hover:text-cyan"
                  >
                    <FaPhoneAlt aria-hidden="true" className="text-sm text-cyan" /> {me.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[15px] text-muted">Location</dt>
                <dd className="mt-2.5 text-[17px] font-semibold">
                  <span className="flex items-center gap-2.5">
                    <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-sm text-cyan" /> {me.location}
                  </span>
                  <span className="mt-1 block text-[15px] font-normal text-muted">
                    {me.timezone}. {me.remoteNote}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[15px] text-muted">Profiles</dt>
                <dd className="flex flex-wrap gap-x-6">
                  <a
                    href={me.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5 text-[17px] font-semibold hover:text-cyan"
                  >
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                  <a
                    href={me.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5 text-[17px] font-semibold hover:text-cyan"
                  >
                    <FaLinkedin aria-hidden="true" /> LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="shell flex flex-col gap-4 py-8 text-[15px] text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {me.fullName}
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7">
          {navigationSections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </footer>
    </>
  );
}
