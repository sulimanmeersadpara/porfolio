"use client";

import { useState } from "react";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { contributedSitesByCompany } from "../data/portfolioData";
import ShowcaseModals from "./ShowcaseModals";

export default function ClientSites() {
  const [companyId, setCompanyId] = useState(contributedSitesByCompany[0].companyId);
  const [inspected, setInspected] = useState(null);
  const company = contributedSitesByCompany.find((item) => item.companyId === companyId);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Choose a company">
        {contributedSitesByCompany.map((item) => {
          const selected = item.companyId === companyId;
          return (
            <button
              key={item.companyId}
              type="button"
              aria-pressed={selected}
              onClick={() => setCompanyId(item.companyId)}
              className={`min-h-12 cursor-pointer rounded-full border px-5 text-[15px] font-semibold transition-colors ${
                selected
                  ? "border-indigo bg-indigo text-white"
                  : "border-line text-muted hover:border-violet hover:text-ink"
              }`}
            >
              {item.companyName} ({item.sites.length})
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-3 lg:grid-cols-[1fr_auto]">
        <p className="max-w-3xl leading-relaxed text-muted">{company.intro}</p>
        <p className="text-[15px] text-emerald lg:text-right">
          {company.statusBadge}
          <span className="block text-muted">{company.locationBadge}</span>
        </p>
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {company.sites.map((site) => (
          <li key={site.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setInspected({ ...site, companyName: company.companyName })}
              aria-label={`Preview ${site.name}`}
              className="frame block aspect-[2.16/1] w-full cursor-pointer"
            >
              <Image
                src={site.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                className="object-cover object-left-top"
              />
            </button>
            <h4 className="mt-5 text-xl font-semibold tracking-tight">{site.name}</h4>
            <p className="mt-1 text-[15px] text-violet">
              {site.sector}, {site.region}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{site.contribution}</p>
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="text-link mt-auto self-start pt-2 text-[15px]"
            >
              {site.domain} <FaExternalLinkAlt aria-hidden="true" className="text-[11px]" />
            </a>
          </li>
        ))}
      </ul>

      <ShowcaseModals site={inspected} onClose={() => setInspected(null)} />
    </>
  );
}
