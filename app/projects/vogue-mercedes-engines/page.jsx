import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaTools } from "react-icons/fa";

export const metadata = {
  title: "Vogue Mercedes Engines | Project Case Study",
  description: "A Mercedes engine service centre website with repair booking and customer management.",
};

export default function VogueMercedesEnginesPage() {
  return (
    <main className="min-h-screen bg-[#11100f] text-[#f7f2e9]">
      <header className="border-b border-[#d3b985]/20">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-6 sm:px-10">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#c8c0b2] hover:text-white"><FaArrowLeft /> Back to projects</Link>
          <span className="text-xs font-semibold uppercase tracking-[.25em] text-[#d3b985]">Automotive services</span>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:py-24">
        <div><p className="flex items-center gap-2 text-sm font-semibold text-[#d3b985]"><FaTools /> MERCEDES ENGINE SERVICE CENTRE</p><h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-.05em] sm:text-7xl">Vogue Mercedes <span className="font-serif italic text-[#d3b985]">Engines</span></h1><p className="mt-6 max-w-xl text-lg leading-8 text-[#c2bbb0]">A dedicated website for a Mercedes engine service centre, bringing service information, repair booking, and customer management into one branded experience.</p><div className="mt-8 flex flex-wrap gap-3"><a href="https://voguemercedesdevelopmentengines.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 bg-[#d3b985] px-6 text-sm font-bold text-[#17140f] hover:bg-[#e7d3aa]">View live project <FaExternalLinkAlt className="text-xs" /></a><a href="#details" className="inline-flex min-h-12 items-center border border-[#d3b985]/40 px-6 text-sm font-semibold text-[#e9dfcc] hover:border-[#d3b985]">Project details</a></div><div className="mt-8 flex flex-wrap gap-2">{["Next.js", "Tailwind CSS", "API"].map((item) => <span key={item} className="border border-[#d3b985]/20 px-3 py-2 text-xs text-[#d8c9a9]">{item}</span>)}</div></div>
        <figure className="overflow-hidden border border-[#d3b985]/20 bg-[#1a1916]"><Image className="aspect-[1.72] w-full object-cover" src="/voguemercedies.png" alt="Vogue Mercedes Engines website preview" width={1896} height={856} priority unoptimized /><figcaption className="flex items-center justify-between px-5 py-4"><span className="font-semibold">Service information meets customer journeys</span><span className="text-xs text-[#a9a092]">01 / Preview</span></figcaption></figure>
      </section>
      <section id="details" className="bg-[#191815]"><div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-10 lg:py-20"><p className="text-xs font-bold uppercase tracking-[.24em] text-[#d3b985]">Designed around the service</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Make it easier to understand the offer and take the next step.</h2><div className="mt-9 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3"><article className="bg-[#191815] p-6"><span className="text-3xl font-serif text-[#d3b985]">01</span><h3 className="mt-4 text-lg font-semibold">Service discovery</h3><p className="mt-2 text-sm leading-6 text-[#bbb4a9]">A focused digital presence for Mercedes engine services and repair information.</p></article><article className="bg-[#191815] p-6"><span className="text-3xl font-serif text-[#d3b985]">02</span><h3 className="mt-4 text-lg font-semibold">Repair booking</h3><p className="mt-2 text-sm leading-6 text-[#bbb4a9]">A booking journey gives customers a direct way to enquire about service and repairs.</p></article><article className="bg-[#191815] p-6"><span className="text-3xl font-serif text-[#d3b985]">03</span><h3 className="mt-4 text-lg font-semibold">Customer management</h3><p className="mt-2 text-sm leading-6 text-[#bbb4a9]">The site supports customer management alongside the service-centre experience.</p></article></div></div></section>
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-10"><div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#d3b985]">Website preview</p><h2 className="mt-3 text-3xl font-semibold">Vogue Mercedes Engines</h2></div><span className="text-xs text-[#a9a092]">Next.js · Tailwind CSS · API</span></div><Image className="w-full border border-[#d3b985]/20 object-contain" src="/voguemercedies.png" alt="Vogue Mercedes Engines page in a desktop preview" width={1896} height={856} unoptimized /></section>
      <footer className="mx-auto flex max-w-[1280px] flex-col gap-4 border-t border-white/10 px-5 py-6 sm:flex-row sm:justify-between sm:px-10"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#c8c0b2] hover:text-white"><FaArrowLeft /> All projects</Link><a href="https://voguemercedesdevelopmentengines.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#d3b985] hover:text-[#f0ddb5]">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
    </main>
  );
}
