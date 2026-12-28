"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaTimes } from "react-icons/fa";

export default function ShowcaseModals({ site, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!site) return;
    dialogRef.current?.showModal();
    window.dispatchEvent(new CustomEvent("dialog-toggle", { detail: true }));
    return () => window.dispatchEvent(new CustomEvent("dialog-toggle", { detail: false }));
  }, [site]);

  if (!site) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      aria-labelledby="modal-site-title"
      data-lenis-prevent
      className="m-auto max-h-[92svh] w-[min(1080px,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-0 text-ink"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="text-[15px] text-muted">Maintained at {site.companyName}</p>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close preview"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:border-cyan hover:text-cyan"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>
      <Image
        src={site.image}
        alt={`${site.name} website`}
        width={1900}
        height={888}
        sizes="(max-width: 1100px) 100vw, 1080px"
        className="h-auto w-full"
      />
      <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h3 id="modal-site-title" className="title-lg">
            {site.name}
          </h3>
          <p className="mt-2 text-[15px] text-cyan">
            {site.sector}, {site.region}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{site.contribution}</p>
        </div>
        <a href={site.url} target="_blank" rel="noreferrer" className="btn btn-primary">
          Visit live site <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
        </a>
      </div>
    </dialog>
  );
}
