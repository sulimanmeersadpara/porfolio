"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";
import { developerProfile, navigationSections } from "../data/portfolioData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-void">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-11 min-w-0 items-center gap-3"
        >
          <Image
            src={developerProfile.logo}
            alt=""
            width={1238}
            height={515}
            sizes="64px"
            className="h-auto w-14 shrink-0"
          />
          <span className="truncate text-[17px] font-semibold tracking-tight">
            {developerProfile.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navigationSections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={`relative py-3 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-cyan after:transition-transform after:duration-300 ${
                active === item.id
                  ? "text-ink after:scale-x-100"
                  : "text-muted after:scale-x-0 hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={developerProfile.cvPath}
            download="SulimanMeerCV.pdf"
            className="hidden min-h-11 items-center gap-2.5 rounded-full bg-ink px-5 text-[15px] font-semibold text-void transition-colors hover:bg-cyan sm:inline-flex"
          >
            <FaDownload aria-hidden="true" className="text-xs" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-lg lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-72px)] overflow-y-auto border-b border-line bg-void lg:hidden"
        >
          <div className="shell flex flex-col pb-8 pt-2">
            {navigationSections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-4 text-2xl font-medium tracking-tight"
              >
                {item.label}
              </a>
            ))}
            <a
              href={developerProfile.cvPath}
              download="SulimanMeerCV.pdf"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary mt-6"
            >
              <FaDownload aria-hidden="true" className="text-sm" />
              Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
