"use client";

import { useEffect } from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaLayerGroup, FaTimes } from "react-icons/fa";

export default function ShowcaseModals({ site, onClose }) {
  useEffect(() => {
    if (!site) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [site, onClose]);

  if (!site) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-site-title"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong relative w-full max-w-4xl overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#28dafa]/35 bg-[#28dafa]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#28dafa]">
              <FaLayerGroup className="text-[10px]" />
              {site.companyName}
            </span>
            <span className="rounded-full border border-[#9c6bff]/35 bg-[#9c6bff]/10 px-3 py-1 font-mono text-[11px] text-[#c9b6ff]">
              Maintained &amp; Enhanced · Existing Codebase
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-white/15 bg-white/5 text-[#d7d3ee] transition hover:border-[#28dafa] hover:text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* Image Preview */}
        <div className="relative aspect-[16/9] w-full bg-[#060717]">
          <Image
            src={site.image}
            alt={`${site.name} screenshot`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover object-top"
            unoptimized
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080a1d] to-transparent" />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#28dafa]">
              {site.domain} · {site.region}
            </p>
            <h3
              id="modal-site-title"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
            >
              {site.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#c9c6dc]">
              {site.contribution}
            </p>
          </div>
          <a
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,#9c6bff,#6655ff)] px-5 text-sm font-bold text-white shadow-[0_0_24px_rgba(117,87,255,0.45)] transition hover:brightness-110"
          >
            Visit Live Site <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      </div>
    </div>
  );
}
