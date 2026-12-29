"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { builtProjects, contributedSitesByCompany } from "../data/portfolioData";
import ShowcaseModals from "./ShowcaseModals";

const FINAL_PROJECT_ID = "sulli-shopping-center";

const built = builtProjects.map((project) => ({
  id: project.id,
  title: project.title,
  category: project.category,
  text: project.summary,
  image: project.image,
  caseStudyUrl: project.caseStudyUrl,
  liveUrl: project.liveUrl,
}));

const clientSites = contributedSitesByCompany.flatMap((company) =>
  company.sites.map((site) => ({
    id: site.id,
    title: site.name,
    category: `${site.sector}, ${site.region}`,
    text: site.contribution,
    image: site.image,
    liveUrl: site.url,
    site,
  })),
);

const cards = [
  ...built.filter((card) => card.id !== FINAL_PROJECT_ID),
  ...clientSites,
  ...built.filter((card) => card.id === FINAL_PROJECT_ID),
];

export default function ProjectGrid() {
  const [inspected, setInspected] = useState(null);

  return (
    <>
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
        {cards.map((card) => {
          const screenshot = (
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              className="object-cover object-left-top"
            />
          );

          return (
            <li
              key={card.id}
              className="card group flex flex-col overflow-hidden"
            >
              {card.caseStudyUrl ? (
                <Link
                  href={card.caseStudyUrl}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="frame block aspect-[2.16/1] !rounded-none"
                >
                  {screenshot}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setInspected(card.site)}
                  aria-label={`Preview ${card.title}`}
                  className="frame block aspect-[2.16/1] w-full cursor-pointer !rounded-none"
                >
                  {screenshot}
                </button>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl font-semibold tracking-tight">{card.title}</h3>
                <p className="mt-1 text-[15px] text-brand-soft">{card.category}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{card.text}</p>
                <div className="mt-auto flex flex-wrap gap-x-6 pt-4 text-[15px]">
                  {card.caseStudyUrl && (
                    <Link href={card.caseStudyUrl} className="text-link">
                      Case study <FaArrowRight aria-hidden="true" className="text-xs text-cyan" />
                      <span className="sr-only">for {card.title}</span>
                    </Link>
                  )}
                  <a href={card.liveUrl} target="_blank" rel="noreferrer" className="text-link">
                    Live site{" "}
                    <FaExternalLinkAlt aria-hidden="true" className="text-[11px] text-cyan" />
                    <span className="sr-only">for {card.title}</span>
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <ShowcaseModals site={inspected} onClose={() => setInspected(null)} />
    </>
  );
}
