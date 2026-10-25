import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaTruck } from "react-icons/fa";

export const metadata = {
  title: "Vogue Vans | Project Case Study",
  description: "A premium van sales and maintenance website with service booking and engine sales.",
};

export default function VogueVansPage() {
  return (
    <main className="min-h-screen bg-[#101312] text-[#f4f7f4]">
      <div className="mx-auto max-w-[1300px] px-5 py-6 sm:px-10">
        <nav className="flex items-center justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#b7c1bc] hover:text-white"><FaArrowLeft /> Portfolio</Link><span className="rounded-full border border-[#9ee0b7]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-[#9ee0b7]">Vogue automotive</span></nav>
        <section className="relative mt-7 overflow-hidden rounded-[28px] border border-white/10 bg-[#171d19]">
          <Image className="absolute inset-0 h-full w-full object-cover opacity-30" src="/voguevan.png" alt="" width={1920} height={872} priority unoptimized />
          <div className="relative grid min-h-[530px] items-end gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-16">
            <div><p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.2em] text-[#9ee0b7]"><FaTruck /> Vans · Sales · Maintenance</p><h1 className="mt-6 max-w-3xl text-6xl font-bold leading-[.9] tracking-[-.07em] sm:text-8xl">Move with <span className="text-[#9ee0b7]">Vogue.</span></h1><p className="mt-7 max-w-xl text-lg leading-8 text-[#d0d8d3]">A premium online experience for van sales and maintenance, bringing service booking and engine sales together under one brand.</p><div className="mt-8 flex flex-wrap gap-3"><a href="https://voguevanengines.co.uk/" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#9ee0b7] px-6 text-sm font-bold text-[#102017] hover:bg-[#b9f4cd]">View live project <FaExternalLinkAlt className="text-xs" /></a><a href="#story" className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold hover:border-[#9ee0b7]">Discover the project</a></div></div>
            <div className="flex flex-wrap gap-2 lg:max-w-[180px] lg:justify-end">{["Next.js", "Tailwind CSS", "API"].map((tag) => <span key={tag} className="rounded-full border border-white/15 bg-black/20 px-3 py-2 text-xs text-[#d9e8de]">{tag}</span>)}</div>
          </div>
        </section>
        <section id="story" className="grid gap-10 py-16 lg:grid-cols-[.65fr_1.35fr] lg:py-24"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#9ee0b7]">The brief</p><h2 className="mt-4 text-3xl font-bold tracking-[-.04em]">One online destination for vans and ongoing care.</h2></div><div className="grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><span className="text-xs text-[#9ee0b7]">01 / SALES</span><h3 className="mt-3 text-xl font-semibold">Van sales</h3><p className="mt-2 text-sm leading-6 text-[#b7c1bc]">A premium presentation for customers exploring vans and engine sales.</p></article><article className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><span className="text-xs text-[#9ee0b7]">02 / SERVICE</span><h3 className="mt-3 text-xl font-semibold">Maintenance</h3><p className="mt-2 text-sm leading-6 text-[#b7c1bc]">Service information helps customers understand the maintenance offering.</p></article><article className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><span className="text-xs text-[#9ee0b7]">03 / ACTION</span><h3 className="mt-3 text-xl font-semibold">Booking</h3><p className="mt-2 text-sm leading-6 text-[#b7c1bc]">A service-booking journey creates a practical next step for visitors.</p></article></div></section>
        <section className="rounded-2xl border border-white/10 bg-[#171d19] p-4 sm:p-7"><Image className="w-full rounded-xl object-cover" src="/voguevan.png" alt="Vogue Vans website preview" width={1920} height={872} unoptimized /><div className="flex flex-col gap-2 px-2 pt-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs uppercase tracking-[.2em] text-[#9ee0b7]">Digital showroom</p><h2 className="mt-2 text-xl font-semibold">A clean, premium website built for the road ahead.</h2></div><span className="text-sm text-[#9aa9a0]">Responsive web experience</span></div></section>
        <footer className="mt-12 flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#b7c1bc] hover:text-white"><FaArrowLeft /> All projects</Link><a href="https://voguevanengines.co.uk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#9ee0b7] hover:text-white">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
      </div>
    </main>
  );
}
