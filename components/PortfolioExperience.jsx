"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  FaArrowRight,
  FaCheck,
  FaCloud,
  FaCode,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaLaptopCode,
  FaLayerGroup,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaServer,
  FaShieldAlt,
  FaTools,
} from "react-icons/fa";

import {
  builtProjects,
  contributedSitesByCompany,
  developerProfile,
  engineeringProcess,
  journeyMilestones,
  navigationSections,
  skillCategories,
} from "../data/portfolioData";
import PortfolioWorld from "./PortfolioWorld";
import Navbar from "./Navbar";
import CustomCursor from "./CustomCursor";
import ShowcaseModals from "./ShowcaseModals";

gsap.registerPlugin(ScrollTrigger);

const categoryIcons = {
  backend: FaServer,
  frontend: FaLaptopCode,
  hosting: FaCloud,
  databases: FaLayerGroup,
  auth: FaShieldAlt,
  tools: FaTools,
};

export default function PortfolioExperience() {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);

  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSkillCategory, setActiveSkillCategory] = useState("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeCompanyId, setActiveCompanyId] = useState("tsventures");
  const [activeShardId, setActiveShardId] = useState(developerProfile.identityShards[0].id);
  const [inspectedSite, setInspectedSite] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Shared mutable state read by the 60fps Three.js render loop without React re-renders
  const worldStateRef = useRef({
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0,
    activeSkillCategory: "all",
    activeProjectImage: builtProjects[0].image,
  });

  const activeProject = builtProjects[activeProjectIndex] || builtProjects[0];

  const activeCompany = useMemo(
    () =>
      contributedSitesByCompany.find((c) => c.companyId === activeCompanyId) ||
      contributedSitesByCompany[0],
    [activeCompanyId]
  );

  // Sync interactive UI selections to Three.js world ref
  useEffect(() => {
    worldStateRef.current.activeSkillCategory = activeSkillCategory;
  }, [activeSkillCategory]);

  useEffect(() => {
    worldStateRef.current.activeProjectImage = activeProject.image;
  }, [activeProject]);

  // Pointer parallax tracking
  useEffect(() => {
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      worldStateRef.current.pointerX = nx;
      worldStateRef.current.pointerY = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Lenis + GSAP ScrollTrigger continuous scroll choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tickerCallback = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      tickerCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    // Track continuous normalized scroll progress + active section
    let rafUpdate = 0;
    const updateScrollState = () => {
      rafUpdate = 0;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
      worldStateRef.current.scrollProgress = progress;
      setScrollProgress(progress);

      const activationPoint = window.scrollY + window.innerHeight * 0.36;
      let currentId = "home";
      for (const item of navigationSections) {
        const el = document.querySelector(`[data-section="${item.id}"]`);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= activationPoint) currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (!rafUpdate) {
        rafUpdate = window.requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateScrollState();

    // Reversible GSAP ScrollTrigger animations per scene
    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 45%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray("[data-parallax-depth]").forEach((el) => {
        const depth = Number(el.getAttribute("data-parallax-depth")) || 24;
        gsap.fromTo(
          el,
          { y: depth },
          {
            y: -depth,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }, rootRef);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafUpdate) window.cancelAnimationFrame(rafUpdate);
      ctx.revert();
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const el = document.querySelector(`[data-section="${sectionId}"]`);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(developerProfile.email).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050510] text-[#f3f1ff]">
      {/* Persistent Continuous 3D WebGL World */}
      <PortfolioWorld worldStateRef={worldStateRef} />

      {/* Precision Magnetic Cursor (Desktop Fine Pointer Only) */}
      <CustomCursor />

      {/* Floating Glass Navbar + Scroll Progress */}
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
      />

      {/* Side Scene Telemetry Rail (Desktop — labels reveal on hover so content never collides) */}
      <aside
        aria-label="Scene navigation"
        className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {navigationSections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleNavigate(sec.id)}
              className="group flex cursor-pointer items-center gap-2.5 border-0 bg-transparent p-0"
              aria-label={`Jump to ${sec.label}`}
            >
              <span className="translate-x-2 rounded-full border border-white/10 bg-[#07081a]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#28dafa] opacity-0 backdrop-blur-md transition-all group-hover:translate-x-0 group-hover:opacity-100">
                {sec.index} · {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? "h-6 w-1.5 bg-[linear-gradient(180deg,#9c6bff,#28dafa)] shadow-[0_0_12px_#28dafa]"
                    : "size-1.5 bg-white/25 group-hover:bg-[#9c6bff]"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Main Scroll Narrative */}
      <main className="relative z-10">
        {/* =======================================================
            SCENE 1 — CINEMATIC ARCHITECTURAL INTRODUCTION
        ======================================================= */}
        <section
          id="home"
          data-section="home"
          className="relative isolate mx-auto flex min-h-screen max-w-[1380px] scroll-mt-20 flex-col justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-screen -translate-x-1/2">
            <Image
              src="/Neon-Codecraft_ Better Future.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-22 mix-blend-lighten"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050510]/88 via-[#050510]/38 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050510] to-transparent" />
          </div>

          <div className="relative z-10 max-w-[580px] rounded-3xl max-lg:bg-[#050510]/65 max-lg:p-5 max-lg:backdrop-blur-md">
            {/* Live Status Pill */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#36e2a1]/35 bg-[#093d3d]/45 px-3.5 py-1.5 backdrop-blur-md">
              <span className="size-2 shrink-0 animate-pulse rounded-full bg-[#36e2a1] shadow-[0_0_10px_#36e2a1]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#95f7df] sm:text-[11px]">
                {developerProfile.status}
              </span>
            </div>

            {/* Eyebrow */}
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#28dafa] sm:text-xs">
              Full Stack Developer · Backend · Frontend · Hosting &amp; DNS
            </p>

            {/* Name Title */}
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.78rem,4.4vw,4.15rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f5f3ff]">
              Muhammad
              <br />
              <span className="text-brand-gradient">Suliman Meer</span>
            </h1>

            {/* Intro Summary */}
            <p className="mt-5 max-w-[540px] text-sm leading-relaxed text-[#d3d0e6] sm:text-base lg:text-lg">
              {developerProfile.heroIntro}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleNavigate("projects")}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[linear-gradient(110deg,#9c6bff,#6655ff)] px-6 text-sm font-bold text-white shadow-[0_0_28px_rgba(117,87,255,0.48)] transition hover:brightness-110"
              >
                Explore 3D Showcase <FaArrowRight className="text-xs" />
              </button>
              <a
                href={developerProfile.cvPath}
                download="SulimanMeerCV.pdf"
                className="glass-panel inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 text-sm font-semibold text-[#eeeaff] transition hover:border-[#28dafa]/60 hover:text-white"
              >
                <FaDownload className="text-xs text-[#28dafa]" />
                Download CV
              </a>
              <button
                type="button"
                onClick={() => handleNavigate("contact")}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-[#d7d3ee] transition hover:border-[#9c6bff]/50 hover:text-white"
              >
                Contact Me
              </button>
            </div>

            {/* Quick Capabilities & Phone Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {[
                "Python · Django · FastAPI",
                "Next.js · React · Tailwind",
                "Hostinger · Cloudflare · SiteGround",
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#9c6bff]/25 bg-[#0a0b1d]/75 px-3.5 py-1.5 font-mono text-[11px] text-[#dedaf2] backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
              <a
                href={developerProfile.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#28dafa]/25 bg-[#28dafa]/10 px-3.5 py-1.5 font-mono text-[11px] text-[#8ef4ff] transition hover:border-[#28dafa]"
              >
                <FaPhoneAlt className="text-[10px]" />
                {developerProfile.phone}
              </a>
            </div>
          </div>

          {/* Floating Code + Deployment Telemetry Card (Bottom Right Desktop) */}
          <div
            data-parallax-depth="20"
            className="glass-panel relative z-10 mt-10 max-w-sm rounded-2xl p-4 lg:absolute lg:bottom-14 lg:right-12 lg:mt-0"
          >
            <div className="mb-2.5 flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#fc7587]" />
              <span className="size-2.5 rounded-full bg-[#ffd45e]" />
              <span className="size-2.5 rounded-full bg-[#5ee0b2]" />
              <span className="ml-auto font-mono text-[10px] text-[#9999ba]">
                deploy_pipeline.py
              </span>
            </div>
            <code className="block font-mono text-xs leading-relaxed text-[#b5d8e8]">
              <span className="text-[#d09bff]">def</span> ship_production(app):
              <br />
              &nbsp;&nbsp;dns = <span className="text-[#6de5bc]">&quot;cloudflare + ssl&quot;</span>
              <br />
              &nbsp;&nbsp;host = <span className="text-[#6de5bc]">&quot;hostinger | siteground | vercel&quot;</span>
              <br />
              &nbsp;&nbsp;<span className="text-[#d09bff]">return</span>{" "}
              <span className="text-[#28dafa]">&quot;200 OK · live&quot;</span>
            </code>
          </div>
        </section>

        {/* =======================================================
            SCENE 2 — ABOUT ME: THE METAMORPHOSIS EXPERIENCE
        ======================================================= */}
        <section
          id="about"
          data-section="about"
          className="mx-auto max-w-[1380px] scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Portrait Architectural Frame */}
            <div data-reveal data-parallax-depth="18" className="relative">
              <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-2.5">
                <div className="relative aspect-[1214/940] w-full overflow-hidden rounded-2xl bg-[#080a24]">
                  <Image
                    src={developerProfile.portrait}
                    alt="Muhammad Suliman Meer working at his laptop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-center"
                    unoptimized
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#e9e6fa]">
                    <FaLaptopCode className="text-[#28dafa]" />
                    Full Stack Developer
                  </span>
                  <span className="rounded-full border border-[#36e2a1]/30 bg-[#36e2a1]/10 px-3 py-1 font-mono text-[11px] text-[#7ef3d1]">
                    TS Ventures · Current
                  </span>
                </div>
              </div>
            </div>

            {/* Choreographed Biography + Morphing Identity Shards */}
            <div data-reveal className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#28dafa]">
                02 · About &amp; Identity
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#f5f3ff] sm:text-5xl">
                {developerProfile.aboutHeadline.split("reliable web systems.")[0]}
                <span className="text-brand-gradient">reliable web systems.</span>
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#c9c6dc] sm:text-base">
                {developerProfile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* 5 Morphing Identity Shards Selector */}
              <div className="mt-7">
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b96b8]">
                  Core Engineering Dimensions (Interact to inspect)
                </p>
                <div className="flex flex-wrap gap-2">
                  {developerProfile.identityShards.map((shard) => {
                    const selected = activeShardId === shard.id;
                    return (
                      <button
                        key={shard.id}
                        type="button"
                        onClick={() => setActiveShardId(shard.id)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          selected
                            ? "border-[#28dafa] bg-[#28dafa]/15 text-white shadow-[0_0_18px_rgba(40,218,250,0.25)]"
                            : "border-[#9c6bff]/25 bg-[#0c0d24]/80 text-[#c9c6dc] hover:border-[#9c6bff]/60 hover:text-white"
                        }`}
                      >
                        {shard.label}
                      </button>
                    );
                  })}
                </div>
                {(() => {
                  const currentShard =
                    developerProfile.identityShards.find((s) => s.id === activeShardId) ||
                    developerProfile.identityShards[0];
                  return (
                    <div className="glass-panel mt-3 rounded-2xl p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-sm font-bold text-white">
                          {currentShard.label}
                        </strong>
                        <span className="font-mono text-[11px] text-[#28dafa]">
                          {currentShard.tech}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#bcb8d4] sm:text-sm">
                        {currentShard.detail}
                      </p>
                    </div>
                  );
                })()}
              </div>

              {/* Education + FYP Bento */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <article className="glass-panel rounded-2xl p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#28dafa]">
                    Education
                  </span>
                  <h3 className="mt-1 font-bold text-[#f3f1ff]">
                    {developerProfile.education.degree}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#a5a1bb]">
                    {developerProfile.education.institution} · {developerProfile.education.period}
                  </p>
                </article>
                <article className="glass-panel rounded-2xl p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9c6bff]">
                    Final Year Project
                  </span>
                  <h3 className="mt-1 font-bold text-[#f3f1ff]">
                    {developerProfile.education.fypTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#a5a1bb]">
                    {developerProfile.education.fypDetail}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SCENE 3 — INTERACTIVE 3D TECHNOLOGY & HOSTING WORLD
        ======================================================= */}
        <section
          id="skills"
          data-section="skills"
          className="mx-auto max-w-[1380px] scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div data-reveal className="glass-panel max-w-3xl rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#28dafa]">
              03 · Technical Stack &amp; Infrastructure
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#f5f3ff] sm:text-5xl">
              Full-stack engineering paired with{" "}
              <span className="text-brand-gradient">production hosting &amp; DNS.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#c9c6dc] sm:text-base">
              Select any orbit below to spotlight its ring in the live 3D constellation — from
              Python/Django/FastAPI APIs and Next.js frontends to domain routing, Cloudflare SSL,
              Hostinger, and SiteGround deployments.
            </p>
          </div>

          {/* 3D Orbit Interactive Filter Pills */}
          <div data-reveal className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSkillCategory("all")}
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs font-semibold transition ${
                activeSkillCategory === "all"
                  ? "border-[#28dafa] bg-[#28dafa]/15 text-white shadow-[0_0_18px_rgba(40,218,250,0.28)]"
                  : "border-white/15 bg-white/[0.03] text-[#c9c6dc] hover:border-[#9c6bff]/60"
              }`}
            >
              All Orbits
            </button>
            {skillCategories.map((cat) => {
              const active = activeSkillCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSkillCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "border-[#9c6bff] bg-[linear-gradient(110deg,#9c6bff,#6655ff)] text-white shadow-[0_0_20px_rgba(156,107,255,0.4)]"
                      : "border-white/15 bg-white/[0.03] text-[#c9c6dc] hover:border-[#9c6bff]/60"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Skill Categories Grid */}
          <div data-reveal className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || FaCode;
              const isSelected = activeSkillCategory === cat.id;
              const isDimmed =
                activeSkillCategory !== "all" && activeSkillCategory !== cat.id;

              return (
                <article
                  key={cat.id}
                  onMouseEnter={() => setActiveSkillCategory(cat.id)}
                  onMouseLeave={() => setActiveSkillCategory("all")}
                  className={`glass-panel group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 ${
                    cat.highlight ? "border-[#36e2a1]/35" : ""
                  } ${
                    isSelected
                      ? "border-[#28dafa]/70 shadow-[0_0_32px_rgba(40,218,250,0.18)]"
                      : ""
                  } ${isDimmed ? "opacity-45" : "opacity-100"}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04]"
                        style={{ color: cat.accent }}
                      >
                        <Icon className="text-lg" />
                      </div>
                      {cat.highlight && (
                        <span className="rounded-full border border-[#36e2a1]/35 bg-[#36e2a1]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7ef3d1]">
                          Infra &amp; Ops
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#f5f3ff]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#9c98b6]">{cat.subtitle}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/12 bg-[#07081a]/85 px-3 py-1.5 text-xs font-medium text-[#e0dcf4] transition-colors group-hover:border-[#9c6bff]/40"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =======================================================
            SCENE 4 — PROJECTS SHOWCASE & MAINTAINED CLIENT SITES
        ======================================================= */}
        <section
          id="projects"
          data-section="projects"
          className="mx-auto max-w-[1380px] scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          {/* Part A: Flagship Projects Built End-to-End */}
          <div data-reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="glass-panel max-w-3xl rounded-3xl p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#28dafa]">
                04 · Flagship Projects (Built End-to-End)
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#f5f3ff] sm:text-5xl">
                Interactive 3D showcase from{" "}
                <span className="text-brand-gradient">backend logic to live UI.</span>
              </h2>
            </div>
            <p className="glass-panel max-w-md rounded-2xl p-4 text-sm text-[#c9c6dc]">
              Select any project below to project its live interface onto the floating 3D
              display and inspect its architecture or open its full case study.
            </p>
          </div>

          <div
            data-reveal
            className="mt-10 grid items-start gap-6 lg:grid-cols-[0.88fr_1.12fr]"
          >
            {/* Interactive Project Selector List */}
            <div className="flex flex-col gap-2.5">
              {builtProjects.map((project, index) => {
                const isActive = index === activeProjectIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveProjectIndex(index)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? "glass-panel-strong border-[#28dafa]/70"
                        : "glass-panel border-white/10 hover:border-[#9c6bff]/45"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? "text-[#28dafa]" : "text-[#8e8ba8]"
                          }`}
                        >
                          {project.number}
                        </span>
                        <h3 className="truncate font-[family-name:var(--font-display)] text-base font-bold text-[#f5f3ff] sm:text-lg">
                          {project.title}
                        </h3>
                      </div>
                      <p className="mt-1 truncate text-xs text-[#a8a4c2]">
                        {project.category}
                      </p>
                    </div>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border transition ${
                        isActive
                          ? "border-[#28dafa] bg-[#28dafa]/15 text-[#28dafa]"
                          : "border-white/15 text-[#9e9ab8] group-hover:border-[#9c6bff] group-hover:text-white"
                      }`}
                    >
                      <FaArrowRight className="text-[11px]" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Project Digital Product Stage */}
            <article className="glass-panel-strong overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07081a]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} interface preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  unoptimized
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a1d] via-transparent to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#36e2a1]/40 bg-[#050510]/85 px-3 py-1 font-mono text-[11px] font-semibold text-[#7ef3d1] backdrop-blur-md">
                    {activeProject.role}
                  </span>
                  <span className="rounded-full border border-[#28dafa]/35 bg-[#050510]/85 px-3 py-1 font-mono text-[11px] text-[#28dafa] backdrop-blur-md">
                    Project {activeProject.number} / 07
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#28dafa]">
                  {activeProject.category}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c9c6dc] sm:text-base">
                  {activeProject.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-[#d6d2eb] sm:text-sm"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#28dafa]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#9c6bff]/25 bg-[#0c0e28]/90 px-3 py-1 font-mono text-[11px] text-[#d5cdfa]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <Link
                    href={activeProject.caseStudyUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[linear-gradient(110deg,#9c6bff,#6655ff)] px-5 text-xs font-bold text-white shadow-[0_0_20px_rgba(117,87,255,0.4)] transition hover:brightness-110 sm:text-sm"
                  >
                    Read Case Study <FaArrowRight className="text-xs" />
                  </Link>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-xs font-semibold text-[#eeeaff] transition hover:border-[#28dafa] hover:text-white sm:text-sm"
                  >
                    Visit Live Site <FaExternalLinkAlt className="text-[11px]" />
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Part B: Production Sites Maintained & Modified (sides-worked) */}
          <div id="sides-worked" data-reveal className="mt-24 scroll-mt-24">
            <div className="glass-panel rounded-3xl p-6 sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#9c6bff]/35 bg-[#9c6bff]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#cbb6ff]">
                    <FaGlobe className="text-[#28dafa]" />
                    Real-World Codebase Ownership
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#f5f3ff] sm:text-4xl">
                    Production Client Sites{" "}
                    <span className="text-brand-gradient">Maintained &amp; Enhanced</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c9c6dc]">
                    Beyond building projects from scratch, teams rely on me to jump into
                    established production websites — understanding full business logic,
                    implementing UI and feature modifications, fixing bugs, and managing
                    deployments. Below are live platforms I have worked on at{" "}
                    <strong className="text-white">TS Ventures</strong> and{" "}
                    <strong className="text-white">4xCode</strong>.
                  </p>
                </div>

                {/* Company Switcher Tabs */}
                <div className="flex shrink-0 flex-wrap gap-2">
                  {contributedSitesByCompany.map((comp) => {
                    const isSelected = comp.companyId === activeCompany.companyId;
                    return (
                      <button
                        key={comp.companyId}
                        type="button"
                        onClick={() => setActiveCompanyId(comp.companyId)}
                        className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                          isSelected
                            ? "border-[#28dafa]/70 bg-[linear-gradient(110deg,#9c6bff,#6655ff)] text-white shadow-[0_0_22px_rgba(117,87,255,0.4)]"
                            : "border-white/15 bg-[#090b1d]/80 text-[#c9c6dc] hover:border-[#9c6bff]/50 hover:text-white"
                        }`}
                      >
                        <span>{comp.companyName}</span>
                        <span className="rounded-full bg-black/25 px-2 py-0.5 font-mono text-[10px]">
                          {comp.sites.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Company Context Banner */}
              <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#070818]/80 p-4 sm:flex-row sm:items-center">
                <p className="max-w-3xl text-xs leading-relaxed text-[#bcb8d4] sm:text-sm">
                  {activeCompany.intro}
                </p>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <span className="rounded-full border border-[#36e2a1]/35 bg-[#36e2a1]/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#7ef3d1]">
                    {activeCompany.statusBadge}
                  </span>
                  <span className="rounded-full border border-[#28dafa]/30 bg-[#28dafa]/10 px-3 py-1 font-mono text-[10px] text-[#8ef4ff]">
                    {activeCompany.locationBadge}
                  </span>
                </div>
              </div>

              {/* Client Sites Grid */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeCompany.sites.map((site) => (
                  <article
                    key={site.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#08091b]/90 transition-all duration-300 hover:-translate-y-1 hover:border-[#28dafa]/50 hover:shadow-[0_14px_38px_rgba(40,218,250,0.12)]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setInspectedSite({
                          ...site,
                          companyName: activeCompany.companyName,
                        })
                      }
                      className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-0 bg-[#050612] p-0 text-left"
                      aria-label={`Inspect ${site.name} screenshot`}
                    >
                      <Image
                        src={site.image}
                        alt={`${site.name} production site`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        unoptimized
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08091b] via-transparent to-transparent opacity-80" />
                      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#050510]/85 px-2.5 py-1 font-mono text-[10px] text-[#c9b6ff] backdrop-blur-md">
                        Modified &amp; Maintained
                      </span>
                      <span className="absolute bottom-3 right-3 rounded-full border border-[#28dafa]/40 bg-[#050510]/85 px-2.5 py-1 font-mono text-[10px] text-[#28dafa] opacity-0 transition group-hover:opacity-100">
                        Inspect ↗
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[#28dafa]">
                            {site.domain}
                          </span>
                          <span className="font-mono text-[10px] text-[#8e8ba8]">
                            {site.region}
                          </span>
                        </div>
                        <h4 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#f5f3ff]">
                          {site.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#b2aecb]">
                          {site.contribution}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            setInspectedSite({
                              ...site,
                              companyName: activeCompany.companyName,
                            })
                          }
                          className="cursor-pointer border-0 bg-transparent p-0 font-mono text-[11px] font-semibold text-[#c9b6ff] transition hover:text-white"
                        >
                          Preview Details
                        </button>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#28dafa] transition hover:text-white"
                        >
                          Live <FaExternalLinkAlt className="text-[9px]" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SCENE 5 — EXPERIENCE, JOURNEY & DEPLOYMENT WORKFLOW
        ======================================================= */}
        <section
          id="experience"
          data-section="experience"
          className="mx-auto max-w-[1380px] scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div data-reveal className="glass-panel max-w-3xl rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#28dafa]">
              05 · Experience &amp; Career Journey
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#f5f3ff] sm:text-5xl">
              From Computer Science foundations to{" "}
              <span className="text-brand-gradient">international client delivery.</span>
            </h2>
          </div>

          {/* 3D Architectural Milestone Timeline */}
          <div className="relative mt-12 space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-[linear-gradient(180deg,#36e2a1,#9c6bff,#28dafa)] sm:before:left-7">
            {journeyMilestones.map((item, idx) => (
              <article
                key={item.id}
                data-reveal
                className="relative pl-12 sm:pl-16"
              >
                {/* Node Dot */}
                <span
                  className={`absolute left-[13px] top-7 grid size-4 place-items-center rounded-full border-2 border-[#050510] sm:left-[21px] ${
                    idx === 0
                      ? "bg-[#36e2a1] shadow-[0_0_16px_#36e2a1]"
                      : idx === 1
                        ? "bg-[#9c6bff] shadow-[0_0_16px_#9c6bff]"
                        : "bg-[#28dafa] shadow-[0_0_16px_#28dafa]"
                  }`}
                />

                <div className="glass-panel-strong rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3.5">
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={`${item.organization} logo`}
                          width={48}
                          height={48}
                          className="size-12 rounded-xl border border-white/15 bg-white object-cover p-1"
                        />
                      ) : (
                        <div className="grid size-12 place-items-center rounded-xl border border-[#28dafa]/35 bg-[#28dafa]/10 font-mono text-xs font-bold text-[#28dafa]">
                          {idx === 0 ? "TSV" : "CS"}
                        </div>
                      )}
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="text-sm text-[#c9c6dc]">
                          {item.organization} ·{" "}
                          <span className="text-[#8e8ba8]">{item.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                          idx === 0
                            ? "border border-[#36e2a1]/40 bg-[#36e2a1]/15 text-[#7ef3d1]"
                            : "border border-[#28dafa]/30 bg-[#28dafa]/10 text-[#8ef4ff]"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#e2dff5]">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div>
                      <p className="text-sm leading-relaxed text-[#c9c6dc] sm:text-base">
                        {item.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#9c6bff]/25 bg-[#0b0d24]/80 px-3 py-1 font-mono text-[11px] text-[#d6cffb]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#070819]/80 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#28dafa]">
                        Key Focus Areas
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs text-[#e3e0f7] sm:text-sm"
                          >
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#9c6bff]" />
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Step Engineering & Hosting Process */}
          <div data-reveal className="mt-16">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9c6bff]">
                  How I Work
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  Understand. Build. <span className="text-brand-gradient">Deploy. Improve.</span>
                </h3>
              </div>
              <span className="font-mono text-xs text-[#9e9ab8]">
                {developerProfile.location} · {developerProfile.timezone} · Remote-ready
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringProcess.map((proc) => (
                <article
                  key={proc.step}
                  className="glass-panel rounded-2xl p-5 transition hover:border-[#28dafa]/45"
                >
                  <span className="inline-grid size-9 place-items-center rounded-xl border border-[#9c6bff]/45 bg-[#12112e] font-mono text-xs font-bold text-[#c7b5ff]">
                    {proc.step}
                  </span>
                  <h4 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {proc.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#b2aecb] sm:text-sm">
                    {proc.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            SCENE 6 — CONTACT FINALE: THE SIGNAL BEACON
        ======================================================= */}
        <section
          id="contact"
          data-section="contact"
          className="mx-auto max-w-[1380px] scroll-mt-20 px-5 pb-16 pt-16 sm:px-8 lg:px-12 lg:pb-24 lg:pt-24"
        >
          <div
            data-reveal
            className="glass-panel-strong relative overflow-hidden rounded-3xl p-7 sm:p-12 lg:p-14"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#9c6bff]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/4 size-72 rounded-full bg-[#28dafa]/15 blur-3xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#28dafa]">
                  06 · Let&apos;s Connect
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                  Ready to build, scale, or{" "}
                  <span className="text-brand-gradient">ship your next product?</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#c9c6dc] sm:text-base">
                  Open to full-stack software engineering roles, backend/frontend builds,
                  existing codebase takeovers, and Hostinger / Cloudflare / SiteGround
                  deployment engagements.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={developerProfile.emailHref}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-white px-6 text-sm font-bold text-[#0b0c1c] transition hover:bg-[#e8e4ff]"
                  >
                    <FaEnvelope />
                    Send Email
                    <FaArrowRight className="text-xs" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#28dafa]/40 bg-[#28dafa]/10 px-5 text-sm font-semibold text-[#9bf5ff] transition hover:bg-[#28dafa]/20"
                  >
                    {copiedEmail ? (
                      <>
                        <FaCheck className="text-[#36e2a1]" /> Copied Email
                      </>
                    ) : (
                      <>
                        <FaCopy /> Copy Email
                      </>
                    )}
                  </button>
                  <a
                    href={developerProfile.cvPath}
                    download="SulimanMeerCV.pdf"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:border-[#9c6bff]"
                  >
                    <FaDownload className="text-xs" />
                    Resume PDF
                  </a>
                </div>
              </div>

              <div className="grid gap-3">
                <a
                  href={developerProfile.emailHref}
                  className="glass-panel flex min-h-[68px] items-center gap-4 rounded-2xl px-5 py-3.5 transition hover:border-[#28dafa]/60"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#9c6bff]/15 text-[#b99eff]">
                    <FaEnvelope />
                  </span>
                  <span className="min-w-0">
                    <small className="block font-mono text-[10px] uppercase tracking-wider text-[#9c98b6]">
                      Email
                    </small>
                    <strong className="block truncate text-sm text-white">
                      {developerProfile.email}
                    </strong>
                  </span>
                </a>

                <a
                  href={developerProfile.phoneHref}
                  className="glass-panel flex min-h-[68px] items-center gap-4 rounded-2xl px-5 py-3.5 transition hover:border-[#28dafa]/60"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#28dafa]/15 text-[#28dafa]">
                    <FaPhoneAlt />
                  </span>
                  <span className="min-w-0">
                    <small className="block font-mono text-[10px] uppercase tracking-wider text-[#9c98b6]">
                      Phone / WhatsApp
                    </small>
                    <strong className="block text-sm text-white">
                      {developerProfile.phone}
                    </strong>
                  </span>
                </a>

                <div className="glass-panel flex min-h-[68px] items-center gap-4 rounded-2xl px-5 py-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#36e2a1]/15 text-[#36e2a1]">
                    <FaMapMarkerAlt />
                  </span>
                  <span className="min-w-0">
                    <small className="block font-mono text-[10px] uppercase tracking-wider text-[#9c98b6]">
                      Location &amp; Timezone
                    </small>
                    <strong className="block text-sm text-white">
                      {developerProfile.location} · {developerProfile.timezone}
                    </strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={developerProfile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl text-sm font-semibold text-[#e6e2fa] transition hover:border-[#9c6bff] hover:text-white"
                  >
                    <FaGithub className="text-lg" /> GitHub
                  </a>
                  <a
                    href={developerProfile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl text-sm font-semibold text-[#e6e2fa] transition hover:border-[#28dafa] hover:text-white"
                  >
                    <FaLinkedin className="text-lg text-[#28dafa]" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#8e8ba8] sm:flex-row">
            <div className="flex items-center gap-3">
              <Image
                src={developerProfile.logo}
                alt="MSM logo"
                width={42}
                height={18}
                className="h-auto w-9 object-contain"
              />
              <span>
                © {new Date().getFullYear()} {developerProfile.fullName}. All rights reserved.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              {navigationSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleNavigate(sec.id)}
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[#a9a5c0] transition hover:text-[#28dafa]"
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </footer>
        </section>
      </main>

      {/* High-Res Inspector Modal for Maintained Client Sites */}
      <ShowcaseModals site={inspectedSite} onClose={() => setInspectedSite(null)} />
    </div>
  );
}
