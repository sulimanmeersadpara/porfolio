import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaWrench } from "react-icons/fa";

export const metadata = {
  title: "Range Rover Repairs | Project Case Study",
  description: "A vehicle repair and maintenance platform with service booking and tracking.",
};

export default function RangeRoverRepairsPage() {
  return (
    <main className="min-h-screen bg-[#090d14] text-[#f1f4f8]">
      <div className="mx-auto max-w-[1260px] px-5 py-6 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-5"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaArrowLeft /> Back to portfolio</Link><span className="text-xs uppercase tracking-[.2em] text-[#f1a466]">Case 05 / Automotive</span></header>
        <section className="grid gap-10 py-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:py-24">
          <div><div className="grid size-12 place-items-center rounded-xl border border-[#f1a466]/30 bg-[#f1a466]/10 text-xl text-[#f1a466]"><FaWrench /></div><p className="mt-6 text-xs font-bold uppercase tracking-[.24em] text-[#f1a466]">Vehicle repair & maintenance</p><h1 className="mt-4 text-5xl font-bold leading-[.96] tracking-[-.06em] sm:text-7xl">Range Rover <span className="text-[#f1a466]">Repairs</span></h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">A focused digital platform for vehicle repair and maintenance, designed to help customers understand available services and take the next step through booking and tracking.</p><a href="https://rangeroverrepairs-test-development.vercel.app/" target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#f1a466] px-6 text-sm font-bold text-[#1a120c] hover:bg-[#ffc18d]">View live project <FaExternalLinkAlt className="text-xs" /></a><div className="mt-7 flex flex-wrap gap-2">{["Next.js", "Tailwind CSS", "API"].map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-slate-300">{item}</span>)}</div></div>
          <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#131923]"><Image className="aspect-[1.72] w-full object-cover" src="/range.png" alt="Range Rover Repairs website preview" width={1920} height={878} priority unoptimized /><figcaption className="flex justify-between px-5 py-4"><span className="font-medium">Service-led customer experience</span><span className="text-xs text-slate-400">Web platform</span></figcaption></figure>
        </section>
        <section className="border-y border-white/10 py-14"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#f1a466]">What it brings together</p><h2 className="mt-4 text-3xl font-bold tracking-[-.04em] sm:text-4xl">Useful steps before, during, and after a repair enquiry.</h2></div><div className="mt-9 grid gap-4 md:grid-cols-3"><article className="rounded-2xl border border-white/10 p-6"><b className="text-sm text-[#f1a466]">01</b><h3 className="mt-4 text-xl font-semibold">Explore services</h3><p className="mt-2 text-sm leading-6 text-slate-300">Present vehicle repair and maintenance information in an accessible online experience.</p></article><article className="rounded-2xl border border-white/10 p-6"><b className="text-sm text-[#f1a466]">02</b><h3 className="mt-4 text-xl font-semibold">Book a service</h3><p className="mt-2 text-sm leading-6 text-slate-300">Give customers a clear route to request repair and maintenance support.</p></article><article className="rounded-2xl border border-white/10 p-6"><b className="text-sm text-[#f1a466]">03</b><h3 className="mt-4 text-xl font-semibold">Track progress</h3><p className="mt-2 text-sm leading-6 text-slate-300">Service tracking keeps the customer journey connected beyond the initial booking.</p></article></div></section>
        <section className="py-14"><div className="mb-5"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#f1a466]">Interface preview</p><h2 className="mt-3 text-3xl font-bold">Built around the repair journey.</h2></div><Image className="w-full rounded-2xl border border-white/10 bg-[#131923] object-contain" src="/range.png" alt="Range Rover Repairs application page preview" width={1920} height={878} unoptimized /></section>
        <footer className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaArrowLeft /> All projects</Link><a href="https://rangeroverrepairs-test-development.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f1a466] hover:text-white">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
      </div>
    </main>
  );
}
