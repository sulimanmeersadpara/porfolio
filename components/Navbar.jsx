"use client";

import { useState } from "react";
import Image from "next/image";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";
import { developerProfile, navigationSections } from "../data/portfolioData";

export default function Navbar({ activeSection, scrollProgress, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-panel mx-auto flex max-w-[1380px] items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="group flex min-w-0 cursor-pointer items-center gap-2.5 border-0 bg-transparent p-0 text-left sm:gap-3"
          aria-label="Muhammad Suliman Meer, return to top"
        >
          <div className="relative flex h-9 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#9c6bff]/30 bg-[#080a24]/80 p-1 transition-colors group-hover:border-[#28dafa]/60 sm:h-10 sm:w-14">
            <Image
              src={developerProfile.logo}
              alt="MSM logo"
              width={120}
              height={50}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-[#f3f1ff] sm:text-base">
              {developerProfile.shortName}
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#28dafa]">
              Full Stack · TS Ventures
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigationSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "bg-[linear-gradient(110deg,#9c6bff,#6655ff)] text-white shadow-[0_0_20px_rgba(117,87,255,0.45)]"
                    : "text-[#c9c6dc] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-65">{item.index}</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={developerProfile.cvPath}
            download="SulimanMeerCV.pdf"
            className="hidden items-center gap-2 rounded-xl bg-[linear-gradient(110deg,#9c6bff,#6655ff)] px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_22px_rgba(117,87,255,0.4)] transition hover:brightness-110 sm:inline-flex"
          >
            <FaDownload className="text-[11px]" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid size-10 cursor-pointer place-items-center rounded-xl border border-[#9c6bff]/35 bg-[#0e0e27]/85 text-[#c7b3ff] transition hover:border-[#28dafa] hover:text-white lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Continuous Scroll Progress Bar */}
      <div className="mx-auto mt-1.5 max-w-[1340px] px-2">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#9c6bff,#6655ff,#28dafa)] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="glass-panel-strong mx-auto mt-2 flex max-w-[1380px] flex-col gap-1 rounded-2xl p-3 lg:hidden">
          {navigationSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left text-sm font-medium transition ${
                  isActive
                    ? "bg-[linear-gradient(110deg,#9c6bff,#6655ff)] text-white"
                    : "text-[#dbd8eb] hover:bg-white/[0.06]"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs opacity-70">{item.index}</span>
              </button>
            );
          })}
          <a
            href={developerProfile.cvPath}
            download="SulimanMeerCV.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#28dafa]/35 bg-[#28dafa]/10 px-4 text-sm font-semibold text-[#28dafa]"
          >
            <FaDownload className="text-xs" />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
