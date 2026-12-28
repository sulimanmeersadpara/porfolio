import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";
import {
  builtProjects,
  contributedSitesByCompany,
  developerProfile as me,
  engineeringProcess,
  journeyMilestones,
  navigationSections,
  skillCategories,
} from "../data/portfolioData";
import ClientSites from "./ClientSites";
import CopyEmail from "./CopyEmail";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";

const clientSiteCount = contributedSitesByCompany.reduce((sum, c) => sum + c.sites.length, 0);

const facts = [
  { value: builtProjects.length, label: "projects built end to end" },
  { value: clientSiteCount, label: "live client sites maintained and improved" },
  { value: contributedSitesByCompany.length, label: "software teams, serving UK and US clients" },
  { value: "BS", label: "in Computer Science, University of Baltistan" },
];

const [flagship, ...otherProjects] = builtProjects;

const flagshipScreens = [
  {
    src: "/sulli_products_detail_page_where_products_varients_size_varients_and_related_products_are.png",
    caption: "Product page with size and colour variants",
  },
  {
    src: "/sulli_admin-employees-dashbaord-admin-can-see-all-cards-but-employees-can-see-given-permission-cards-only.png",
    caption: "Staff dashboard, filtered by permission",
  },
  {
    src: "/sulli_order_page_which_can_see_admin_or_permission_employee.png",
    caption: "Order fulfilment for employees",
  },
];

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-1">
      <Link href={project.caseStudyUrl} className="text-link">
        Read case study <FaArrowRight aria-hidden="true" className="text-xs text-cyan" />
        <span className="sr-only">for {project.title}</span>
      </Link>
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">
        Live site <FaExternalLinkAlt aria-hidden="true" className="text-[11px] text-cyan" />
        <span className="sr-only">for {project.title}</span>
      </a>
    </div>
  );
}

export default function PortfolioExperience() {
  return (
    <>
      <SmoothScroll />
      <Navbar />

      <main>
        {/* Hero: the photo is shown clean, all text sits on the solid ground below it */}
        <section id="home" className="flex flex-col lg:min-h-[calc(100svh-73px)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:min-h-[340px] lg:flex-1">
            <Image
              src="/Neon-Codecraft_ Better Future.png"
              alt="Developer writing Django code at a dual-monitor desk, city skyline at night behind"
              fill
              preload
              quality={90}
              sizes="(max-width: 640px) 150vw, 100vw"
              className="hero-photo object-cover object-[72%_50%] lg:object-[50%_18%]"
            />
          </div>

          <div className="shell grid gap-x-16 gap-y-7 py-9 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:py-11">
            <div>
              <h1 className="text-[clamp(2.7rem,6.3vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
                Muhammad <span className="block">Suliman Meer</span>
              </h1>
              <p className="mt-5 text-[clamp(1.1rem,1.9vw,1.65rem)] font-medium tracking-tight text-cyan">
                {me.role}, backend to deployment
              </p>
            </div>
            <div>
              <p className="max-w-xl text-[17px] leading-relaxed text-[#dcd9ec]">{me.heroIntro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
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
              <p className="mt-6 flex items-center gap-3 text-[15px] text-emerald">
                <span className="size-2 shrink-0 rounded-full bg-emerald" />
                {me.status}
              </p>
            </div>
          </div>
        </section>

        {/* Proof at a glance */}
        <div className="border-y border-line bg-surface">
          <dl className="shell grid grid-cols-2 gap-x-8 gap-y-10 py-12 lg:grid-cols-4 lg:py-16">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[15rem] text-[15px] leading-snug text-muted">
                  {fact.label}
                </dt>
                <dd className="text-[clamp(3rem,6vw,5.25rem)] font-medium leading-none tracking-[-0.05em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Work */}
        <section id="projects" className="section">
          <div className="shell">
            <div data-reveal className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <h2 className="title-xl">Built end to end, from backend logic to live interface</h2>
              <p className="lead lg:pb-2">
                Seven projects built and shipped by me. Each one opens to a full case study.
              </p>
            </div>

            {/* Flagship */}
            <article data-reveal className="mt-14 overflow-hidden rounded-3xl bg-surface lg:mt-20">
              <div className="group">
                <Link
                  href={flagship.caseStudyUrl}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="frame block aspect-[16/10] !rounded-none sm:aspect-[2.1/1]"
                >
                  <Image
                    src={flagship.image}
                    alt=""
                    fill
                    sizes="(max-width: 1400px) 100vw, 1300px"
                    className="object-cover object-top"
                  />
                </Link>
              </div>
              <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:p-14">
                <div>
                  <p className="text-[15px] text-violet">{flagship.category}</p>
                  <h3 className="title-lg mt-2">{flagship.title}</h3>
                  <p className="lead mt-5">{flagship.summary}</p>
                  <div className="mt-6">
                    <ProjectLinks project={flagship} />
                  </div>
                </div>
                <div>
                  <ul className="divide-y divide-line border-y border-line">
                    {flagship.highlights.map((item) => (
                      <li key={item} className="py-4 text-[17px] leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">
                    {flagship.stack.join(", ")}
                  </p>
                </div>
              </div>
              <ul className="grid gap-6 px-6 pb-8 sm:grid-cols-3 sm:px-10 sm:pb-10 lg:px-14 lg:pb-14">
                {flagshipScreens.map((screen) => (
                  <li key={screen.src}>
                    <div className="frame aspect-[4/3]">
                      <Image
                        src={screen.src}
                        alt={screen.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 420px"
                        className="object-cover object-top"
                      />
                    </div>
                    <p className="mt-3 text-[15px] text-muted">{screen.caption}</p>
                  </li>
                ))}
              </ul>
            </article>

            <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-24 lg:gap-x-14 lg:gap-y-24">
              {otherProjects.map((project) => (
                <article key={project.id} data-reveal className="group flex flex-col">
                  <Link
                    href={project.caseStudyUrl}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="frame block aspect-[2.16/1]"
                  >
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-cover object-left-top"
                    />
                  </Link>
                  <p className="mt-6 text-[15px] text-violet">{project.category}</p>
                  <h3 className="title-lg mt-1.5">{project.title}</h3>
                  <p className="mt-4 text-[17px] leading-relaxed text-muted">{project.summary}</p>
                  <p className="mt-4 text-[15px]">{project.stack.join(", ")}</p>
                  <div className="mt-auto pt-4">
                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Client codebases */}
        <div id="sides-worked" className="section border-y border-line bg-surface">
          <div className="shell">
            <h2 data-reveal className="title-xl max-w-5xl">
              Trusted inside live client codebases
            </h2>
            <p data-reveal className="lead mt-6 max-w-3xl">
              Beyond building from scratch, I step into established production websites: learning
              the business logic, changing UI and features, fixing bugs and managing deployments.
            </p>
            <ClientSites />
          </div>
        </div>

        {/* Expertise */}
        <section id="skills" className="section">
          <div className="shell">
            <h2 data-reveal className="title-xl max-w-5xl">
              Full-stack engineering, with the hosting and DNS handled too
            </h2>
            <div className="mt-14 border-b border-line lg:mt-20">
              {skillCategories.map((category) => (
                <div
                  key={category.id}
                  data-reveal
                  className="grid gap-x-12 gap-y-5 border-t border-line py-8 lg:grid-cols-[1fr_1.7fr] lg:py-10"
                >
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{category.title}</h3>
                    <p className="mt-2 text-[15px] text-muted">{category.subtitle}</p>
                  </div>
                  <ul className="flex flex-wrap content-start items-start gap-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-raised px-4 py-2 text-[17px] font-medium sm:px-5 sm:py-2.5 sm:text-lg"
                      >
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
                    <p className="mt-2 text-lg text-violet">{item.role}</p>
                    <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-muted">
                      {item.summary}
                    </p>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-[16px] leading-snug">
                          <span
                            aria-hidden="true"
                            className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-indigo"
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
            <ol data-reveal className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringProcess.map((step, index) => (
                <li key={step.step} className="border-t-2 border-indigo pt-5">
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
                  src={me.portrait}
                  alt="Muhammad Suliman Meer working at his laptop"
                  width={1214}
                  height={940}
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
                    <dt className="text-[15px] text-violet">Education</dt>
                    <dd className="mt-1 text-lg font-semibold">{me.education.degree}</dd>
                    <dd className="text-[15px] text-muted">
                      {me.education.institution}, {me.education.period}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] text-violet">Final year project</dt>
                    <dd className="mt-1 text-lg font-semibold">{me.education.fypTitle}</dd>
                    <dd className="text-[15px] text-muted">{me.education.fypDetail}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <ul className="mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-5">
              {me.identityShards.map((strength) => (
                <li key={strength.id} data-reveal className="border-t border-line pt-5">
                  <h3 className="text-lg font-semibold tracking-tight">{strength.label}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{strength.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-indigo text-white">
          <div className="shell py-20 lg:py-32">
            <h2 className="title-xl max-w-5xl !text-[clamp(2.6rem,7vw,6.5rem)]">
              Let&apos;s build your next product
            </h2>
            <p className="mt-7 max-w-2xl text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">
              Open to full-stack roles, backend and frontend builds, existing codebase takeovers,
              and Hostinger, Cloudflare or SiteGround deployments.
            </p>

            <a
              href={me.emailHref}
              className="mt-12 inline-block max-w-full text-[clamp(1.15rem,3.6vw,2.75rem)] font-medium tracking-tight underline decoration-2 underline-offset-8 [overflow-wrap:anywhere] hover:decoration-cyan"
            >
              {me.email}
            </a>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={me.emailHref} className="btn bg-white text-void hover:bg-cyan">
                <FaEnvelope aria-hidden="true" /> Send email
              </a>
              <CopyEmail
                email={me.email}
                className="btn cursor-pointer border border-white hover:bg-white hover:text-void"
              />
              <a
                href={me.cvPath}
                download="SulimanMeerCV.pdf"
                className="btn border border-white hover:bg-white hover:text-void"
              >
                <FaDownload aria-hidden="true" className="text-sm" /> Download CV
              </a>
            </div>

            <dl className="mt-16 grid gap-8 border-t border-white/40 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-[15px]">Phone and WhatsApp</dt>
                <dd>
                  <a
                    href={me.phoneHref}
                    className="inline-flex min-h-11 items-center gap-3 text-xl font-semibold hover:underline"
                  >
                    <FaPhoneAlt aria-hidden="true" className="text-sm" /> {me.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[15px]">Location</dt>
                <dd className="mt-2 text-xl font-semibold">
                  {me.location}
                  <span className="block text-[15px] font-normal">
                    {me.timezone}. {me.remoteNote}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[15px]">Profiles</dt>
                <dd className="flex flex-wrap gap-x-7">
                  <a
                    href={me.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5 text-xl font-semibold hover:underline"
                  >
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                  <a
                    href={me.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5 text-xl font-semibold hover:underline"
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
