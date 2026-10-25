import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaSearch } from "react-icons/fa";

export const metadata = {
  title: "Image Gallery App | Project Case Study",
  description: "A responsive React image gallery with search, categories, and a clean layout.",
};

export default function ImageGalleryPage() {
  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#24231f]">
      <div className="mx-auto max-w-[1260px] px-5 py-6 sm:px-10">
        <header className="flex items-center justify-between border-b border-[#24231f]/15 pb-5"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#5b5952] hover:text-black"><FaArrowLeft /> Portfolio</Link><span className="text-xs font-semibold uppercase tracking-[.22em] text-[#737067]">A visual project / 07</span></header>
        <section className="grid gap-10 py-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:py-24">
          <div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#82724d]">React · Tailwind CSS · Responsive</p><h1 className="mt-5 text-6xl font-semibold leading-[.92] tracking-[-.07em] sm:text-8xl">Images, <span className="font-serif italic font-normal text-[#9a8350]">beautifully</span> found.</h1><p className="mt-7 max-w-xl text-lg leading-8 text-[#65625a]">A personal image gallery with a clean layout that helps visitors search and browse images by category, on both large and small screens.</p><div className="mt-8 flex flex-wrap gap-3"><a href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#292821] px-6 text-sm font-bold text-white hover:bg-[#4d493c]">View live project <FaExternalLinkAlt className="text-xs" /></a><a href="#gallery" className="inline-flex min-h-12 items-center rounded-full border border-[#24231f]/20 px-6 text-sm font-semibold hover:border-[#82724d]">See the gallery</a></div></div>
          <figure className="overflow-hidden rounded-[26px] bg-white p-3 shadow-[0_25px_75px_rgba(45,41,31,.14)] sm:p-5"><Image className="aspect-[1.72] w-full rounded-[18px] object-cover" src="/gallery.png" alt="Responsive image gallery application preview" width={1920} height={880} priority unoptimized /><figcaption className="flex items-center gap-3 px-2 pt-4 text-sm text-[#77736a]"><FaSearch className="text-[#9a8350]" /> Find a photo, explore a category, enjoy the view.</figcaption></figure>
        </section>
        <section className="grid gap-8 border-y border-[#24231f]/15 py-12 sm:grid-cols-3"><article><span className="text-xs font-bold tracking-[.18em] text-[#9a8350]">01 / FIND</span><h2 className="mt-3 text-xl font-semibold">Search with ease</h2><p className="mt-2 text-sm leading-6 text-[#65625a]">A search interaction helps visitors get to the images they are looking for.</p></article><article className="sm:border-x sm:border-[#24231f]/15 sm:px-8"><span className="text-xs font-bold tracking-[.18em] text-[#9a8350]">02 / BROWSE</span><h2 className="mt-3 text-xl font-semibold">Explore categories</h2><p className="mt-2 text-sm leading-6 text-[#65625a]">Category browsing gives the collection an easy-to-scan structure.</p></article><article><span className="text-xs font-bold tracking-[.18em] text-[#9a8350]">03 / ENJOY</span><h2 className="mt-3 text-xl font-semibold">Responsive by design</h2><p className="mt-2 text-sm leading-6 text-[#65625a]">A responsive layout keeps the gallery comfortable across screen sizes.</p></article></section>
        <section id="gallery" className="py-14"><div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#9a8350]">Gallery concept</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">A calm canvas for images.</h2></div><span className="text-sm text-[#77736a]">Search · Categories · Responsive</span></div><Image className="w-full rounded-2xl border border-[#24231f]/10 bg-white object-contain p-2 sm:p-4" src="/gallery.png" alt="Image gallery layout and browsing interface" width={1920} height={880} unoptimized /></section>
        <footer className="flex flex-col gap-4 border-t border-[#24231f]/15 py-6 sm:flex-row sm:justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#5b5952] hover:text-black"><FaArrowLeft /> All projects</Link><a href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#82724d] hover:text-black">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
      </div>
    </main>
  );
}
