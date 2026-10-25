import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaRegNewspaper } from "react-icons/fa";

export const metadata = {
  title: "Blogs API Management | Project Case Study",
  description: "A Django blog platform with an API, admin panel, and content management system.",
};

export default function BlogsApiManagementPage() {
  return (
    <main className="min-h-screen bg-[#0d0d18] text-[#f5f3ff]">
      <div className="mx-auto max-w-[1220px] px-5 py-6 sm:px-10">
        <nav className="flex items-center justify-between border-b border-violet-100/10 pb-5"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-violet-100/70 hover:text-white"><FaArrowLeft /> Back to projects</Link><span className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">Content platform</span></nav>
        <section className="grid gap-11 py-14 lg:grid-cols-[.72fr_1.28fr] lg:items-center lg:py-24">
          <div><div className="inline-grid size-12 place-items-center rounded-full bg-violet-300/10 text-xl text-violet-300"><FaRegNewspaper /></div><p className="mt-6 text-xs font-bold uppercase tracking-[.24em] text-violet-300">Django · Python · PostgreSQL</p><h1 className="mt-4 text-5xl font-bold leading-[.98] tracking-[-.055em] sm:text-7xl">Blogs API <span className="font-serif font-normal italic text-violet-300">Management</span></h1><p className="mt-6 max-w-xl text-lg leading-8 text-violet-100/70">A blog platform that pairs a public reading experience with an API, an admin panel, and tools for managing written content.</p><a href="https://voguefixmymotor.co.uk/blog" target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-violet-300 px-6 text-sm font-bold text-[#171324] hover:bg-violet-200">View live project <FaExternalLinkAlt className="text-xs" /></a></div>
          <figure className="overflow-hidden rounded-3xl border border-violet-200/15 bg-[#171624] shadow-[0_25px_90px_rgba(0,0,0,.45)]"><Image className="aspect-[1.72] w-full object-cover" src="/blogs.png" alt="Blogs API Management interface preview" width={1920} height={880} priority unoptimized /><figcaption className="flex items-center justify-between px-5 py-4"><span className="font-semibold">From content to presentation</span><span className="text-xs text-violet-100/50">Editorial tools</span></figcaption></figure>
        </section>
        <section className="rounded-3xl border border-violet-200/10 bg-violet-100/[.035] p-6 sm:p-9"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">Project structure</p><h2 className="mt-4 text-3xl font-bold tracking-[-.04em]">A content workflow with separate responsibilities.</h2></div><div className="mt-8 grid gap-4 md:grid-cols-3"><article className="rounded-2xl bg-[#11111d] p-6"><span className="text-2xl font-serif text-violet-300">01</span><h3 className="mt-4 text-xl font-semibold">Public blog</h3><p className="mt-2 text-sm leading-6 text-violet-100/65">A visitor-facing place to browse and read published blog content.</p></article><article className="rounded-2xl bg-[#11111d] p-6"><span className="text-2xl font-serif text-violet-300">02</span><h3 className="mt-4 text-xl font-semibold">API layer</h3><p className="mt-2 text-sm leading-6 text-violet-100/65">An API supports the connection between blog content and the application.</p></article><article className="rounded-2xl bg-[#11111d] p-6"><span className="text-2xl font-serif text-violet-300">03</span><h3 className="mt-4 text-xl font-semibold">Content management</h3><p className="mt-2 text-sm leading-6 text-violet-100/65">An admin panel and CMS make it possible to manage the blog content.</p></article></div></section>
        <section className="py-14"><p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">Application preview</p><h2 className="mt-3 text-3xl font-bold">A clean home for managed content.</h2><Image className="mt-6 w-full rounded-2xl border border-violet-200/10 object-contain" src="/blogs.png" alt="Blog application shown in a desktop preview" width={1920} height={880} unoptimized /></section>
        <footer className="flex flex-col gap-4 border-t border-violet-100/10 py-6 sm:flex-row sm:justify-between"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-violet-100/70 hover:text-white"><FaArrowLeft /> All projects</Link><a href="https://voguefixmymotor.co.uk/blog" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white">View live project <FaExternalLinkAlt className="text-xs" /></a></footer>
      </div>
    </main>
  );
}
