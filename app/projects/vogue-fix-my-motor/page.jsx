import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";

export const metadata = {
  title: "Vogue Fix My Motor | Project Case Study",
  description: "A modern website for a UK automobile business, built with Next.js and Tailwind CSS.",
};

export default function VogueFixMyMotorPage() {
  return (
    <main className="min-h-screen bg-[#080b10] text-[#f3f6fb]">
      <div className="mx-auto max-w-[1240px] px-5 py-6 sm:px-9 lg:px-12">
        <nav className="flex justify-between border-b border-white/10 pb-5">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaArrowLeft /> Portfolio</Link>
          <span className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Selected work / 01</span>
        </nav>
        <section className="grid gap-10 py-14 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-cyan-300">Automotive · Business website</p>
            <h1 className="mt-5 text-5xl font-bold leading-[.98] tracking-[-.06em] sm:text-7xl">Vogue <span className="text-cyan-300">Fix My Motor</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">A modern digital home for a UK-based automobile business. The website brings the company online with dynamic content and a clear, contemporary interface.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center gap-3 rounded-md bg-cyan-300 px-5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200" href="https://voguefixmymotor.co.uk/" target="_blank" rel="noreferrer">View live project <FaExternalLinkAlt className="text-xs" /></a>
              <a className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold hover:border-cyan-300/70" href="#overview">Explore the build <FaArrowRight className="text-xs" /></a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">{["Next.js", "Tailwind CSS", "API integration"].map((item) => <span className="rounded border border-cyan-200/20 bg-cyan-200/[.06] px-3 py-2 text-xs text-cyan-100" key={item}>{item}</span>)}</div>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111820] shadow-[0_25px_80px_rgba(0,0,0,.45)]">
            <Image className="aspect-[1.72] w-full object-cover" src="/vogue.png" alt="Vogue Fix My Motor website preview" width={1892} height={860} priority unoptimized />
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4"><span className="font-semibold">A confident online presence</span><span className="text-xs text-slate-400">United Kingdom</span></div>
          </div>
        </section>
        <section id="overview" className="grid gap-12 border-y border-white/10 py-12 lg:grid-cols-[.65fr_1.35fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Project overview</p><h2 className="mt-4 text-3xl font-bold tracking-[-.04em]">A clear first impression for an automotive brand.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-lg border border-white/10 bg-white/[.035] p-5"><span className="text-xs text-cyan-300">01 / PRESENTATION</span><h3 className="mt-3 text-lg font-semibold">Modern business website</h3><p className="mt-2 text-sm leading-6 text-slate-300">A polished interface that introduces the automobile business and presents its online content in a consistent way.</p></article>
            <article className="rounded-lg border border-white/10 bg-white/[.035] p-5"><span className="text-xs text-cyan-300">02 / CONTENT</span><h3 className="mt-3 text-lg font-semibold">Dynamic content</h3><p className="mt-2 text-sm leading-6 text-slate-300">API-connected content keeps the site experience structured and supports changing business information.</p></article>
            <article className="rounded-lg border border-white/10 bg-white/[.035] p-5 sm:col-span-2"><span className="text-xs text-cyan-300">03 / BUILD</span><h3 className="mt-3 text-lg font-semibold">Responsive frontend</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Next.js and Tailwind CSS provide the foundation for a responsive website that feels at home across screen sizes.</p></article>
          </div>
        </section>
        <section className="py-14"><div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Visual preview</p><h2 className="mt-3 text-3xl font-bold">Built for a business on the move.</h2></div><span className="hidden text-sm text-slate-400 sm:block">Vogue Fix My Motor</span></div><Image className="max-h-[680px] w-full rounded-xl border border-white/10 bg-[#111820] object-contain" src="/vogue.png" alt="Full preview of the Vogue Fix My Motor website" width={1892} height={860} unoptimized /></section>
        <footer className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaArrowLeft /> All projects</Link><a className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-100" href="https://voguefixmymotor.co.uk/" target="_blank" rel="noreferrer">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
      </div>
    </main>
  );
}
