"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FaArrowRight,
  FaBars,
  FaBriefcase,
  FaCode,
  FaDatabase,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLaptopCode,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPython,
  FaReact,
  FaServer,
  FaTimes,
} from "react-icons/fa";

const navigationItems = [
  { section: "home", label: "Home" },
  { section: "about", label: "About" },
  { section: "experience", label: "Experience" },
  { section: "projects", label: "Projects" },
  { section: "skills", label: "Skills" },
  { section: "contact", label: "Contact" },
];

const ui = {
  header: "fixed inset-x-[10px] top-0 z-20 h-12 border-b border-[rgba(104,90,255,.28)] bg-[rgba(5,5,16,.91)] backdrop-blur-[16px] min-[1100px]:inset-x-5 min-[1100px]:h-[72px] max-[680px]:h-[56px]",
  navShell: "relative mx-auto flex h-full w-full items-center justify-between gap-[18px] max-[1100px]:gap-2 max-[680px]:gap-1",
  brand: "inline-flex cursor-pointer items-center gap-[7px] border-0 bg-transparent p-0 text-left min-[1100px]:gap-3 max-[680px]:gap-1",
  brandImage: "h-auto w-[38px] max-w-none object-contain min-[1100px]:w-[90px] max-[680px]:w-[48px]",
  brandCopy: "flex flex-col gap-0.5 whitespace-nowrap [&_strong]:text-[9px] [&_strong]:font-bold [&_strong]:text-[#f1efff] [&_small]:text-[7px] [&_small]:text-[#aaa7c4] min-[1100px]:gap-1 [&_strong]:min-[1100px]:text-base [&_small]:min-[1100px]:text-xs max-[680px]:gap-px [&_strong]:max-[680px]:text-[12px] [&_small]:max-[680px]:text-[10px]",
  desktopNav: "flex items-center gap-4 [&_button]:relative [&_button]:border-0 [&_button]:bg-transparent [&_button]:py-[5px] [&_button]:text-[9px] [&_button]:text-[#cbc8dc] [&_button]:transition-colors [&_button:hover]:text-[#c2b0ff] [&_button.active]:rounded-md [&_button.active]:bg-[linear-gradient(110deg,#9c6bff,#6655ff)] [&_button.active]:px-[9px] [&_button.active]:py-[5px] [&_button.active]:text-white [&_button.active]:shadow-[0_0_14px_rgba(117,87,255,.36)] min-[1100px]:gap-[27px] [&_button]:min-[1100px]:px-0 [&_button]:min-[1100px]:py-[10px] [&_button]:min-[1100px]:text-[15px] [&_button.active]:min-[1100px]:rounded-[9px] [&_button.active]:min-[1100px]:px-[17px] [&_button.active]:min-[1100px]:py-[10px] max-[760px]:gap-2 [&_button]:max-[760px]:text-[8px] max-[680px]:hidden",
  headerDownload: "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(110deg,#9c6bff,#6655ff)] px-3 py-[7px] text-[9px] font-bold shadow-[0_0_17px_rgba(117,87,255,.45)] transition-[filter] hover:brightness-[1.13] [&_svg]:text-[8px] min-[1100px]:gap-[9px] min-[1100px]:px-5 min-[1100px]:py-3 min-[1100px]:text-sm [&_svg]:min-[1100px]:text-[13px] max-[760px]:px-[9px] max-[760px]:py-1.5 max-[760px]:text-[8px] max-[680px]:hidden",
  menuToggle: "hidden max-[680px]:grid max-[680px]:size-9 max-[680px]:place-items-center max-[680px]:rounded-md max-[680px]:border max-[680px]:border-[rgba(134,113,255,.45)] max-[680px]:bg-[rgba(14,14,39,.85)] max-[680px]:p-0 max-[680px]:text-base max-[680px]:text-[#b49aff]",
  mobileNav: "absolute inset-x-0 top-[56px] flex flex-col border-b border-[rgba(145,123,255,.35)] bg-[rgba(6,6,19,.98)] px-3 pb-3 pt-2 shadow-[0_12px_22px_rgba(0,0,0,.5)] [&_button]:flex [&_button]:min-h-10 [&_button]:items-center [&_button]:gap-2 [&_button]:rounded [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-2 [&_button]:py-2 [&_button]:text-left [&_button]:text-sm [&_button]:text-[#dbd8eb] [&_button.active]:bg-[linear-gradient(110deg,#9c6bff,#6655ff)] [&_button.active]:text-white [&_a]:flex [&_a]:min-h-10 [&_a]:items-center [&_a]:gap-2 [&_a]:px-2 [&_a]:py-2 [&_a]:text-sm [&_a]:text-[#b49aff]",
  main: "flex flex-col gap-[15px] overflow-hidden bg-[#050510]",
  hero: "relative isolate flex min-h-[460px] items-center bg-[#080a24] bg-[url('/Neon%20Codecraft_%20Better%20Future.png')] bg-cover bg-[position:center_49%] px-[10px] pb-8 pt-[100px] [scroll-margin-top:48px] before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(90deg,rgba(6,7,31,.98),rgba(7,8,34,.91)_39%,rgba(6,8,28,.42)_66%,rgba(3,5,19,.1)),linear-gradient(0deg,rgba(5,5,16,.9),transparent_28%)] before:content-[''] min-[1100px]:min-h-[720px] min-[1100px]:px-5 min-[1100px]:pb-10 min-[1100px]:pt-[115px] min-[1100px]:[scroll-margin-top:72px] min-[1400px]:min-h-[610px] max-[680px]:min-h-[470px] max-[680px]:items-center max-[680px]:bg-center max-[680px]:px-5 max-[680px]:pb-8 max-[680px]:pt-[72px] max-[680px]:[scroll-margin-top:56px] max-[680px]:before:bg-[linear-gradient(90deg,rgba(7,8,33,.97),rgba(8,9,34,.82)_49%,rgba(8,9,30,.16)),linear-gradient(0deg,rgba(4,5,18,.78),transparent_50%)]",
  heroContent: "relative z-[1] w-[min(47%,500px)] min-[1100px]:w-[min(50%,850px)] max-[680px]:w-[68%] max-[680px]:max-w-[420px] max-[350px]:w-[72%]",
  eyebrow: "eyebrow mb-2 text-[8px] font-extrabold uppercase leading-[1.2] tracking-[.18em] text-[#28dafa] max-[1100px]:mb-1.5 max-[1100px]:text-[7px] max-[680px]:mb-[5px] max-[680px]:text-[12px] max-[680px]:tracking-[.16em]",
  heroEyebrow: "mb-0 w-fit rounded-full border border-[rgba(49,226,194,.34)] bg-[rgba(9,61,61,.32)] px-2 py-[5px] text-[#8ef4dc] normal-case tracking-[.04em] min-[1100px]:px-[15px] min-[1100px]:py-[9px] min-[1100px]:text-xs max-[680px]:px-[5px] max-[680px]:py-[3px] max-[680px]:text-[12px] [&_span]:mr-1 [&_span]:inline-block [&_span]:size-[5px] [&_span]:rounded-full [&_span]:bg-[#36e2a1] [&_span]:shadow-[0_0_8px_#36e2a1] min-[1100px]:[&_span]:mr-[7px] min-[1100px]:[&_span]:size-[9px] max-[680px]:[&_span]:mr-[3px] max-[680px]:[&_span]:size-1",
  heroTitle: "my-3 text-[clamp(38px,5vw,68px)] font-extrabold leading-[.99] tracking-[-.055em] text-[#f5f3ff] min-[1100px]:my-5 min-[1100px]:text-[clamp(82px,5.4vw,106px)] max-[680px]:my-[7px] max-[680px]:text-[clamp(23px,7vw,28px)] max-[680px]:tracking-[-.05em]",
  gradientText: "bg-[linear-gradient(95deg,#a374ff_0%,#5f7dff_52%,#25d9e7_100%)] bg-clip-text text-transparent",
  heroDescription: "m-0 max-w-[420px] text-[11px] leading-[1.6] text-[#c9c6dc] min-[1100px]:max-w-[690px] min-[1100px]:text-xl max-[680px]:max-w-[185px] max-[680px]:text-[13px] max-[680px]:leading-[1.55]",
  heroActions: "mt-[11px] flex flex-wrap gap-[7px] min-[1100px]:mt-[22px] min-[1100px]:gap-[14px] max-[680px]:mt-[7px] max-[680px]:gap-[5px]",
  button: "inline-flex min-h-[30px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(159,135,255,.4)] px-3 text-[9px] font-bold min-[1100px]:min-h-[58px] min-[1100px]:gap-[10px] min-[1100px]:px-6 min-[1100px]:text-[15px] max-[680px]:min-h-[21px] max-[680px]:px-[7px] max-[680px]:text-[13px] [&_svg]:max-[680px]:text-[13px]",
  buttonPrimary: "border-transparent bg-[linear-gradient(110deg,#9b6bff,#5d59ff)] text-white shadow-[0_0_15px_rgba(113,83,255,.42)]",
  buttonOutline: "bg-[rgba(9,11,29,.62)] text-[#eeeaff]",
  heroTech: "mt-[9px] flex flex-wrap gap-[5px] min-[1100px]:mt-[18px] min-[1100px]:gap-[9px] max-[680px]:mt-[5px] max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(142,132,222,.22)] [&_span]:bg-[rgba(10,10,29,.55)] [&_span]:px-[6px] [&_span]:py-1 [&_span]:text-[7px] [&_span]:text-[#dedaf2] [&_svg]:text-[8px] [&_svg]:text-[#b9a8ff] [&_span:first-child_svg]:text-[#ffd34f] min-[1100px]:[&_span]:gap-[6px] min-[1100px]:[&_span]:px-3 min-[1100px]:[&_span]:py-2 min-[1100px]:[&_span]:text-xs min-[1100px]:[&_svg]:text-base max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-[3px] max-[680px]:[&_span]:text-[12px] max-[680px]:[&_svg]:text-[13px]",
  techMark: "inline-grid size-[10px] place-items-center rounded-[3px] bg-[#08765f] text-[6px] not-italic text-white min-[1100px]:size-[18px] min-[1100px]:text-[10px] max-[680px]:size-[7px] max-[680px]:text-[10px]",
  fastApiMark: "bg-[#04a8a2] text-[8px] min-[1100px]:text-sm",
  nextMark: "rounded-full border border-[#d8d5e8] bg-[#11121c] text-[6px] min-[1100px]:text-[11px]",
  heroPhone: "mt-2 inline-flex items-center gap-[5px] text-[7px] text-[#d8d5eb] min-[1100px]:mt-[17px] min-[1100px]:gap-[9px] min-[1100px]:text-[13px] max-[680px]:mt-1 max-[680px]:gap-[3px] max-[680px]:text-[12px] [&_svg]:rounded-full [&_svg]:bg-[rgba(40,218,250,.17)] [&_svg]:p-1 [&_svg]:text-sm [&_svg]:text-[#28dafa] min-[1100px]:[&_svg]:p-[7px] min-[1100px]:[&_svg]:text-[22px] max-[680px]:[&_svg]:p-[3px] max-[680px]:[&_svg]:text-[10px]",
  heroStack: "absolute right-[10px] top-[18%] z-[2] flex flex-col gap-2 min-[1100px]:gap-3 max-[680px]:top-[17%] max-[680px]:gap-[3px]",
  heroFloat: "flex items-center gap-[5px] rounded-[7px] border border-[rgba(155,127,255,.5)] bg-[rgba(6,8,28,.84)] px-2 py-1.5 text-[8px] text-[#d9d5ed] shadow-[0_0_20px_rgba(88,94,255,.22)] backdrop-blur-[9px] min-[1100px]:gap-[9px] min-[1100px]:rounded-[11px] min-[1100px]:px-4 min-[1100px]:py-3 min-[1100px]:text-sm max-[680px]:gap-[3px] max-[680px]:rounded-[5px] max-[680px]:px-[5px] max-[680px]:py-1 max-[680px]:text-[12px] [&_i]:size-[6px] [&_i]:rounded-[2px] [&_i]:bg-[#26d8df] [&_i]:shadow-[0_0_8px_#26d8df] [&_b]:font-semibold [&_b]:text-[#66def5] min-[1100px]:[&_i]:size-[10px] max-[680px]:[&_i]:size-1",
  heroTerminal: "absolute bottom-[12%] right-[33%] z-[2] w-[185px] translate-x-1/2 rounded-[9px] border border-[rgba(155,127,255,.5)] bg-[rgba(6,8,28,.84)] px-[10px] py-2 shadow-[0_0_20px_rgba(88,94,255,.22)] backdrop-blur-[9px] min-[1100px]:w-[370px] min-[1100px]:rounded-2xl min-[1100px]:px-5 min-[1100px]:py-4 max-[680px]:hidden max-[680px]:bottom-[8%] max-[680px]:right-[31%] max-[680px]:w-[99px] max-[680px]:rounded-md max-[680px]:px-[6px] max-[680px]:py-[5px] max-[350px]:right-[29%] max-[350px]:w-[88px] [&_code]:text-[7px] [&_code]:leading-[1.6] [&_code]:text-[#b5d8e8] [&_code_b]:text-[#d09bff] [&_code_em]:not-italic [&_code_em]:text-[#6de5bc] min-[1100px]:[&_code]:text-[13px] max-[680px]:[&_code]:text-[10px] [&_.terminal-dots]:mb-[6px] [&_.terminal-dots]:flex [&_.terminal-dots]:items-center [&_.terminal-dots]:gap-1 [&_.terminal-dots_i]:size-[5px] [&_.terminal-dots_i]:rounded-full [&_.terminal-dots_i:first-child]:bg-[#fc7587] [&_.terminal-dots_i:nth-child(2)]:bg-[#ffd45e] [&_.terminal-dots_i:nth-child(3)]:bg-[#5ee0b2] [&_.terminal-dots_span]:ml-auto [&_.terminal-dots_span]:text-[6px] [&_.terminal-dots_span]:text-[#9999ba] min-[1100px]:[&_.terminal-dots]:mb-3 min-[1100px]:[&_.terminal-dots]:gap-2 min-[1100px]:[&_.terminal-dots_i]:size-[9px] min-[1100px]:[&_.terminal-dots_span]:text-[11px] max-[680px]:[&_.terminal-dots]:mb-[3px] max-[680px]:[&_.terminal-dots]:gap-0.5 max-[680px]:[&_.terminal-dots_i]:size-[3px] max-[680px]:[&_.terminal-dots_span]:text-[10px]",
  ticker: "mx-auto flex min-h-6 w-[calc(100%-50px)] items-center justify-around gap-[10px] overflow-hidden whitespace-nowrap border-y border-[rgba(124,93,255,.12)] text-[#8e8ba8] min-[1100px]:min-h-[82px] min-[1100px]:w-[calc(100%-40px)] min-[1100px]:gap-[22px] [&_span]:text-[7px] [&_b]:text-[7px] [&_b]:text-[#8770ff] min-[1100px]:[&_span]:text-[13px] min-[1100px]:[&_b]:text-[13px] max-[680px]:min-h-9 max-[680px]:min-w-0 max-[680px]:max-w-full max-[680px]:w-[calc(100%-20px)] max-[680px]:gap-3 max-[680px]:overflow-x-auto max-[680px]:[&_span]:text-[11px] max-[680px]:[&_b]:text-[11px]",
  contentSection: "mx-auto w-[calc(100%-50px)] min-[1100px]:w-[calc(100%-40px)] max-[680px]:w-[calc(100%-20px)]",
  aboutSection: "mx-auto grid w-[calc(100%-50px)] grid-cols-[.86fr_1.14fr] items-center gap-[30px] px-0 pb-[22px] pt-1 [scroll-margin-top:60px] min-[1100px]:w-[calc(100%-40px)] min-[1100px]:gap-10 min-[1100px]:px-0 min-[1100px]:py-[15px] min-[1100px]:[scroll-margin-top:88px] max-[680px]:w-[calc(100%-20px)] max-[680px]:grid-cols-1 max-[680px]:gap-5 max-[680px]:p-0 max-[680px]:[scroll-margin-top:56px]",
  portraitWrap: "relative min-w-0",
  portrait: "block h-auto w-full aspect-[1214/940] rounded-[14px] border border-[#5378ff] bg-[#080a24] object-contain object-center shadow-[0_0_18px_rgba(72,105,255,.4),0_0_45px_rgba(103,75,255,.2)] min-[1100px]:rounded-3xl max-[680px]:rounded-[9px]",
  portraitTag: "absolute bottom-[9px] right-0 flex items-center gap-[6px] rounded-lg border border-[rgba(135,116,255,.25)] bg-[#14152e] px-[9px] py-[7px] text-[8px] text-[#eeeaff] min-[1100px]:bottom-5 min-[1100px]:gap-3 min-[1100px]:rounded-xl min-[1100px]:px-[18px] min-[1100px]:py-[14px] min-[1100px]:text-[13px] max-[680px]:bottom-[5px] max-[680px]:gap-[3px] max-[680px]:rounded-[5px] max-[680px]:px-[5px] max-[680px]:py-1 max-[680px]:text-[12px] [&_svg]:text-[#9b7cff] min-[1100px]:[&_svg]:text-[17px] max-[680px]:[&_svg]:text-[13px]",
  aboutCopy: "[&_h2]:m-0 [&_h2]:text-[clamp(22px,2.5vw,31px)] [&_h2]:font-bold [&_h2]:leading-[1.12] [&_h2]:tracking-[-.04em] [&_h2]:text-[#f3f0ff] [&_>p:not(.eyebrow)]:mt-2 [&_>p:not(.eyebrow)]:text-[10px] [&_>p:not(.eyebrow)]:leading-[1.55] [&_>p:not(.eyebrow)]:text-[#bcb9d0] [&_.eyebrow]:mb-2 [&_.value-pills]:mt-[10px] [&_.value-pills]:flex [&_.value-pills]:flex-wrap [&_.value-pills]:gap-[5px] [&_.value-pills_span]:rounded-full [&_.value-pills_span]:border [&_.value-pills_span]:border-[rgba(143,123,255,.25)] [&_.value-pills_span]:px-[7px] [&_.value-pills_span]:py-[5px] [&_.value-pills_span]:text-[7px] [&_.value-pills_span]:text-[#c8c3e1] [&_.about-info-grid]:mt-[9px] [&_.about-info-grid]:grid [&_.about-info-grid]:grid-cols-2 [&_.about-info-grid]:gap-[7px] [&_.about-info-grid_article]:flex [&_.about-info-grid_article]:min-w-0 [&_.about-info-grid_article]:flex-col [&_.about-info-grid_article]:gap-1 [&_.about-info-grid_article]:rounded-lg [&_.about-info-grid_article]:border [&_.about-info-grid_article]:border-[rgba(138,119,230,.24)] [&_.about-info-grid_article]:bg-[linear-gradient(145deg,rgba(25,24,53,.88),rgba(11,12,27,.86))] [&_.about-info-grid_article]:p-2 [&_.about-info-grid_small]:text-[6px] [&_.about-info-grid_small]:font-extrabold [&_.about-info-grid_small]:tracking-[.12em] [&_.about-info-grid_small]:text-[#39dce8] [&_.about-info-grid_strong]:overflow-hidden [&_.about-info-grid_strong]:text-ellipsis [&_.about-info-grid_strong]:whitespace-nowrap [&_.about-info-grid_strong]:text-[8px] [&_.about-info-grid_strong]:text-[#eeeaff] [&_.about-info-grid_span]:text-[6px] [&_.about-info-grid_span]:leading-[1.4] [&_.about-info-grid_span]:text-[#a5a1bb] min-[1100px]:[&_h2]:text-[clamp(48px,3.1vw,62px)] min-[1100px]:[&_>p:not(.eyebrow)]:mt-[18px] min-[1100px]:[&_>p:not(.eyebrow)]:text-[17px] min-[1100px]:[&_>p:not(.eyebrow)]:leading-[1.65] min-[1100px]:[&_.value-pills]:mt-5 min-[1100px]:[&_.value-pills]:gap-[9px] min-[1100px]:[&_.value-pills_span]:px-[14px] min-[1100px]:[&_.value-pills_span]:py-[10px] min-[1100px]:[&_.value-pills_span]:text-xs min-[1100px]:[&_.about-info-grid]:mt-[17px] min-[1100px]:[&_.about-info-grid]:gap-[13px] min-[1100px]:[&_.about-info-grid_article]:gap-2 min-[1100px]:[&_.about-info-grid_article]:rounded-xl min-[1100px]:[&_.about-info-grid_article]:p-[18px] min-[1100px]:[&_.about-info-grid_small]:text-[11px] min-[1100px]:[&_.about-info-grid_strong]:text-[15px] min-[1100px]:[&_.about-info-grid_span]:text-xs max-[680px]:[&_h2]:text-[13px] max-[680px]:[&_h2]:leading-[1.08] max-[680px]:[&_>p:not(.eyebrow)]:mt-[5px] max-[680px]:[&_>p:not(.eyebrow)]:text-[12px] max-[680px]:[&_>p:not(.eyebrow)]:leading-[1.45] max-[680px]:[&_.eyebrow]:mb-1 max-[680px]:[&_.value-pills]:mt-[6px] max-[680px]:[&_.value-pills]:gap-[3px] max-[680px]:[&_.value-pills_span]:px-1 max-[680px]:[&_.value-pills_span]:py-[3px] max-[680px]:[&_.value-pills_span]:text-[10px] max-[680px]:[&_.about-info-grid]:mt-[5px] max-[680px]:[&_.about-info-grid]:gap-[3px] max-[680px]:[&_.about-info-grid_article]:gap-[3px] max-[680px]:[&_.about-info-grid_article]:rounded-[5px] max-[680px]:[&_.about-info-grid_article]:p-1 max-[680px]:[&_.about-info-grid_small]:text-[9px] max-[680px]:[&_.about-info-grid_strong]:text-[11px] max-[680px]:[&_.about-info-grid_span]:text-[9px]",
  sectionHeading: "section-heading mx-auto mb-[14px] text-center [&_.eyebrow]:mb-[5px] [&_h2]:text-[clamp(22px,2.35vw,29px)] min-[1100px]:mb-5 min-[1100px]:[&_.eyebrow]:mb-[10px] min-[1100px]:[&_h2]:text-[clamp(48px,3vw,58px)] max-[680px]:mb-2 max-[680px]:[&_.eyebrow]:mb-1 max-[680px]:[&_h2]:text-sm",
  experience: "py-[22px] pb-[25px] [scroll-margin-top:56px] min-[1100px]:py-[15px] min-[1100px]:[scroll-margin-top:88px] max-[680px]:py-[10px] max-[680px]:[scroll-margin-top:40px]",
  experienceCard: "mt-0 grid grid-cols-[1.1fr_.9fr] items-stretch gap-3 rounded-[13px] border border-[rgba(135,116,255,.28)] bg-[linear-gradient(115deg,rgba(23,21,48,.95),rgba(10,12,28,.92))] p-3 shadow-[0_8px_24px_rgba(0,0,0,.28),0_0_20px_rgba(117,88,255,.1)] min-[1100px]:mt-[26px] min-[1100px]:gap-6 min-[1100px]:rounded-[20px] min-[1100px]:p-6 max-[680px]:grid-cols-1 max-[680px]:gap-4 max-[680px]:rounded-[9px] max-[680px]:p-3",
  companyRow: "flex items-center gap-[9px] border-b border-[rgba(144,123,255,.17)] pb-2 [&_img]:size-7 [&_img]:rounded-md [&_img]:object-cover [&_div]:flex [&_div]:flex-1 [&_div]:flex-col [&_div]:gap-[3px] [&_strong]:text-[10px] [&_span]:text-[7px] [&_span]:text-[#8c89a8] [&_small]:rounded-full [&_small]:bg-[rgba(38,220,218,.1)] [&_small]:px-[6px] [&_small]:py-1 [&_small]:text-[7px] [&_small]:text-[#60d4d6] min-[1100px]:gap-[17px] min-[1100px]:pb-[15px] [&_img]:min-[1100px]:size-[54px] [&_img]:min-[1100px]:rounded-[9px] [&_div]:min-[1100px]:gap-[6px] [&_strong]:min-[1100px]:text-[17px] [&_span]:min-[1100px]:text-xs [&_small]:min-[1100px]:px-[11px] [&_small]:min-[1100px]:py-[7px] [&_small]:min-[1100px]:text-xs max-[680px]:gap-[5px] max-[680px]:pb-[5px] [&_img]:max-[680px]:size-[17px] [&_img]:max-[680px]:rounded [&_div]:max-[680px]:gap-0.5 [&_strong]:max-[680px]:text-[13px] [&_span]:max-[680px]:text-[10px] [&_small]:max-[680px]:px-1 [&_small]:max-[680px]:py-[3px] [&_small]:max-[680px]:text-[10px]",
  experienceDetails: "[&_p]:mt-2 [&_p]:text-[8px] [&_p]:leading-[1.55] [&_p]:text-[#aaa8c2] [&_.experience-tags]:mt-[9px] [&_.experience-tags]:flex [&_.experience-tags]:flex-wrap [&_.experience-tags]:gap-1 [&_.experience-tags_span]:rounded-full [&_.experience-tags_span]:border [&_.experience-tags_span]:border-[rgba(138,123,255,.21)] [&_.experience-tags_span]:px-[6px] [&_.experience-tags_span]:py-1 [&_.experience-tags_span]:text-[6px] [&_.experience-tags_span]:text-[#c8c3e1] min-[1100px]:[&_p]:mt-[15px] min-[1100px]:[&_p]:text-sm min-[1100px]:[&_p]:leading-[1.6] min-[1100px]:[&_.experience-tags]:mt-[17px] min-[1100px]:[&_.experience-tags]:gap-2 min-[1100px]:[&_.experience-tags_span]:px-[11px] min-[1100px]:[&_.experience-tags_span]:py-2 min-[1100px]:[&_.experience-tags_span]:text-[11px] max-[680px]:[&_p]:mt-[5px] max-[680px]:[&_p]:text-[11px] max-[680px]:[&_p]:leading-[1.42] max-[680px]:[&_.experience-tags]:mt-[5px] max-[680px]:[&_.experience-tags]:gap-0.5 max-[680px]:[&_.experience-tags_span]:px-1 max-[680px]:[&_.experience-tags_span]:py-0.5 max-[680px]:[&_.experience-tags_span]:text-[10px]",
  experiencePhoto: "relative min-h-[130px] min-w-0 [&_img]:h-full [&_img]:min-h-[130px] [&_img]:w-full [&_img]:rounded-[9px] [&_img]:border [&_img]:border-[rgba(91,128,255,.6)] [&_img]:object-cover min-[1100px]:min-h-[390px] [&_img]:min-[1100px]:min-h-[390px] [&_img]:min-[1100px]:rounded-[15px] max-[680px]:min-h-[190px] [&_img]:max-[680px]:min-h-[190px] [&_img]:max-[680px]:rounded-[6px] [&_.experience-code]:absolute [&_.experience-code]:bottom-[5px] [&_.experience-code]:right-[5px] [&_.experience-code]:w-[58%] [&_.experience-code]:rounded-[7px] [&_.experience-code]:border [&_.experience-code]:border-[rgba(140,117,255,.52)] [&_.experience-code]:bg-[rgba(7,8,24,.91)] [&_.experience-code]:px-2 [&_.experience-code]:py-[6px] [&_.experience-code]:shadow-[0_0_15px_rgba(93,84,255,.25)] [&_.experience-code_code]:text-[6px] [&_.experience-code_code]:leading-[1.6] [&_.experience-code_code]:text-[#c4c1d9] [&_.experience-code_code_b]:text-[#8e7aff] [&_.experience-code_code_em]:not-italic [&_.experience-code_code_em]:text-[#5bded5] [&_.experience-code_code_strong]:text-[#75e0a8] min-[1100px]:[&_.experience-code]:right-[10px] min-[1100px]:[&_.experience-code]:bottom-[10px] min-[1100px]:[&_.experience-code]:rounded-[11px] min-[1100px]:[&_.experience-code]:px-[15px] min-[1100px]:[&_.experience-code]:py-3 min-[1100px]:[&_.experience-code_code]:text-[11px] max-[680px]:[&_.experience-code]:right-[3px] max-[680px]:[&_.experience-code]:bottom-[3px] max-[680px]:[&_.experience-code]:w-[66%] max-[680px]:[&_.experience-code]:rounded max-[680px]:[&_.experience-code]:p-1 max-[680px]:[&_.experience-code_code]:text-[9px] max-[680px]:[&_.experience-code_.terminal-dots]:mb-0.5 max-[680px]:[&_.experience-code_.terminal-dots_i]:size-[3px] max-[680px]:[&_.experience-code_.terminal-dots_span]:text-[9px]",
  experienceHighlights: "mt-[9px] grid grid-cols-4 gap-2 [&_article]:flex [&_article]:min-h-[62px] [&_article]:flex-col [&_article]:gap-1 [&_article]:rounded-lg [&_article]:border [&_article]:border-[rgba(129,117,207,.17)] [&_article]:bg-[linear-gradient(140deg,#101222,#0a0b17)] [&_article]:p-2 [&_b]:grid [&_b]:size-[14px] [&_b]:place-items-center [&_b]:rounded [&_b]:bg-[rgba(52,213,220,.13)] [&_b]:text-[6px] [&_b]:text-[#4be0dd] [&_strong]:text-[7px] [&_span]:text-[6px] [&_span]:leading-[1.35] [&_span]:text-[#908da8] min-[1100px]:mt-[18px] min-[1100px]:gap-[14px] [&_article]:min-[1100px]:min-h-32 [&_article]:min-[1100px]:gap-[9px] [&_article]:min-[1100px]:rounded-xl [&_article]:min-[1100px]:p-4 [&_b]:min-[1100px]:size-[27px] [&_b]:min-[1100px]:rounded-[7px] [&_b]:min-[1100px]:text-[11px] [&_strong]:min-[1100px]:text-[13px] [&_span]:min-[1100px]:text-[11px] max-[680px]:mt-[5px] max-[680px]:gap-1 max-[680px]:grid-cols-2 [&_article]:max-[680px]:min-h-[90px] [&_article]:max-[680px]:gap-[3px] [&_article]:max-[680px]:rounded-md [&_article]:max-[680px]:p-[5px] [&_b]:max-[680px]:size-[9px] [&_b]:max-[680px]:rounded [&_b]:max-[680px]:text-[10px] [&_strong]:max-[680px]:text-[11px] [&_span]:max-[680px]:text-[10px]",
  projects: "py-[23px] pb-6 [scroll-margin-top:54px] min-[1100px]:py-[15px] min-[1100px]:[scroll-margin-top:88px] max-[680px]:pt-5 max-[680px]:pb-[10px] max-[680px]:[scroll-margin-top:40px]",
  projectsHeading: "mb-[15px] [&_h2_span]:text-[#a98bff] min-[1100px]:mb-5 max-[680px]:mb-[9px] [&_h2]:max-[680px]:text-sm",
  sectionSubtitle: "mx-auto mt-1.5 max-w-[520px] text-[8px] leading-[1.5] text-[#9996af] min-[1100px]:mt-[13px] min-[1100px]:max-w-[800px] min-[1100px]:text-sm max-[680px]:mt-1 max-[680px]:max-w-[250px] max-[680px]:text-[12px]",
  projectGrid: "grid grid-cols-3 gap-4 max-[680px]:grid-cols-2 max-[680px]:gap-3",
  projectCard: "min-w-0 overflow-hidden rounded-[10px] border border-[rgba(123,101,224,.26)] bg-[linear-gradient(150deg,rgba(21,20,43,.97),rgba(9,10,23,.98))] shadow-[0_5px_18px_rgba(0,0,0,.17)] min-[1100px]:rounded-2xl max-[680px]:rounded-[7px]",
  projectImage: "block h-[112px] overflow-hidden bg-[#101223] min-[1100px]:h-[320px] max-[680px]:h-[120px] [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-300 [&:hover_img]:scale-[1.035]",
  projectContent: "p-[8px_9px_9px] [&_h3]:mb-[5px] [&_h3]:overflow-hidden [&_h3]:text-ellipsis [&_h3]:whitespace-nowrap [&_h3]:text-[9px] [&_h3]:font-bold [&_h3]:text-[#e9e6fa] [&_p]:my-[6px] [&_p]:min-h-[29px] [&_p]:text-[7px] [&_p]:leading-[1.45] [&_p]:text-[#a4a1b8] min-[1100px]:p-[17px_19px_19px] [&_h3]:min-[1100px]:mb-[9px] [&_h3]:min-[1100px]:text-[17px] [&_p]:min-[1100px]:my-1 [&_p]:min-[1100px]:min-h-[60px] [&_p]:min-[1100px]:text-[13px] max-[680px]:flex max-[680px]:h-auto max-[680px]:min-h-[180px] max-[680px]:flex-col max-[680px]:p-3 [&_h3]:max-[680px]:mb-2 [&_h3]:max-[680px]:text-sm [&_p]:max-[680px]:my-2 [&_p]:max-[680px]:max-h-none [&_p]:max-[680px]:min-h-0 [&_p]:max-[680px]:overflow-visible [&_p]:max-[680px]:text-[12px] [&_p]:max-[680px]:leading-[1.38]",
  projectTags: "flex flex-wrap gap-[3px] [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(133,118,232,.23)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#aaa5cb] min-[1100px]:gap-[7px] [&_span]:min-[1100px]:px-[9px] [&_span]:min-[1100px]:py-[5px] [&_span]:min-[1100px]:text-[11px] max-[680px]:gap-0.5 [&_span]:max-[680px]:px-1 [&_span]:max-[680px]:py-0.5 [&_span]:max-[680px]:text-[10px] [&_span]:max-[680px]:leading-[1.1]",
  projectLink: "inline-flex items-center gap-1 text-[7px] font-bold text-[#af98ff] [&_svg]:text-[6px] min-[1100px]:gap-2 min-[1100px]:text-xs [&_svg]:min-[1100px]:text-[10px] max-[680px]:gap-[3px] max-[680px]:text-[11px] [&_svg]:max-[680px]:text-[10px]",
  projectComing: "col-span-2 min-h-full",
  comingImage: "flex h-full min-h-[170px] w-full cursor-pointer flex-col items-center justify-center gap-[6px] border-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(104,76,235,.2),transparent_63%)] p-[10px] text-center min-[1100px]:gap-3 min-[1100px]:p-[18px] max-[680px]:gap-1 max-[680px]:p-[6px] [&_b]:grid [&_b]:size-[27px] [&_b]:place-items-center [&_b]:rounded-lg [&_b]:bg-[linear-gradient(130deg,#a56eff,#625aff)] [&_b]:text-[9px] [&_b]:shadow-[0_0_18px_rgba(126,91,255,.45)] [&_strong]:text-[9px] [&_span]:max-w-[145px] [&_span]:text-[7px] [&_span]:text-[#9290aa] [&_small]:rounded-full [&_small]:border [&_small]:border-[rgba(46,210,201,.35)] [&_small]:px-[7px] [&_small]:py-[3px] [&_small]:text-[6px] [&_small]:text-[#5bcfc9] min-[1100px]:[&_b]:size-[54px] min-[1100px]:[&_b]:rounded-[14px] min-[1100px]:[&_b]:text-[15px] min-[1100px]:[&_strong]:text-[17px] min-[1100px]:[&_span]:max-w-[280px] min-[1100px]:[&_span]:text-[13px] min-[1100px]:[&_small]:px-[11px] min-[1100px]:[&_small]:py-[6px] min-[1100px]:[&_small]:text-[10px] max-[680px]:min-h-full [&_b]:max-[680px]:size-[18px] [&_b]:max-[680px]:rounded-[5px] [&_b]:max-[680px]:text-[13px] [&_strong]:max-[680px]:text-[13px] [&_span]:max-[680px]:max-w-[95px] [&_span]:max-[680px]:text-[11px] [&_small]:max-[680px]:px-[5px] [&_small]:max-[680px]:py-0.5 [&_small]:max-[680px]:text-[10px]",
  skills: "py-6 pb-[22px] [scroll-margin-top:54px] [&_.section-heading]:mb-[13px] min-[1100px]:py-[15px] min-[1100px]:[scroll-margin-top:88px] [&_.section-heading]:min-[1100px]:mb-5 max-[680px]:py-[10px] max-[680px]:[scroll-margin-top:40px] [&_.section-heading]:max-[680px]:mb-2 [&_.section-heading_h2]:max-[680px]:text-sm [&_.section-subtitle]:max-[680px]:max-w-[295px]",
  skillsBoard: "grid grid-cols-3 gap-[7px] max-[680px]:grid-cols-2 max-[680px]:gap-3 [&_.skill-group]:min-w-0 [&_.skill-group]:min-h-[63px] [&_.skill-group]:rounded-[9px] [&_.skill-group]:border [&_.skill-group]:border-[rgba(131,118,215,.18)] [&_.skill-group]:bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] [&_.skill-group]:p-[9px] [&_.skill-group_h3]:mb-[7px] [&_.skill-group_h3]:flex [&_.skill-group_h3]:items-center [&_.skill-group_h3]:gap-[6px] [&_.skill-group_h3]:text-[8px] [&_.skill-group_h3]:text-[#e0ddf1] [&_.skill-group_h3_svg]:text-[9px] [&_.skill-group_h3_svg]:text-[#b39aff] [&_.skill-group_>div]:flex [&_.skill-group_>div]:flex-wrap [&_.skill-group_>div]:gap-1 [&_.skill-group_>div_span]:inline-flex [&_.skill-group_>div_span]:items-center [&_.skill-group_>div_span]:gap-[3px] [&_.skill-group_>div_span]:whitespace-nowrap [&_.skill-group_>div_span]:rounded-full [&_.skill-group_>div_span]:border [&_.skill-group_>div_span]:border-[rgba(139,129,190,.19)] [&_.skill-group_>div_span]:bg-[rgba(10,11,25,.8)] [&_.skill-group_>div_span]:px-[5px] [&_.skill-group_>div_span]:py-[3px] [&_.skill-group_>div_span]:text-[6px] [&_.skill-group_>div_span]:text-[#c1bdd5] [&_.skill-group_>div_svg]:text-[7px] [&_.skill-group_>div_svg]:text-[#67d9ec] [&_.skill-group-wide]:col-span-full [&_.skill-group-wide]:flex [&_.skill-group-wide]:min-h-[38px] [&_.skill-group-wide]:items-center [&_.skill-group-wide]:gap-3 [&_.skill-group-wide_h3]:m-0 [&_.skill-group-wide_h3]:flex-none [&_.skill-group-wide_>div]:flex-1 min-[1100px]:gap-4 [&_.skill-group]:min-[1100px]:min-h-[155px] [&_.skill-group]:min-[1100px]:rounded-[14px] [&_.skill-group]:min-[1100px]:p-5 [&_.skill-group_h3]:min-[1100px]:mb-[15px] [&_.skill-group_h3]:min-[1100px]:gap-3 [&_.skill-group_h3]:min-[1100px]:text-[15px] [&_.skill-group_h3_svg]:min-[1100px]:text-[17px] [&_.skill-group_>div]:min-[1100px]:gap-2 [&_.skill-group_>div_span]:min-[1100px]:gap-[6px] [&_.skill-group_>div_span]:min-[1100px]:px-[10px] [&_.skill-group_>div_span]:min-[1100px]:py-[7px] [&_.skill-group_>div_span]:min-[1100px]:text-[11px] [&_.skill-group_>div_svg]:min-[1100px]:text-[13px] [&_.skill-group-wide]:min-[1100px]:min-h-[86px] [&_.skill-group-wide]:min-[1100px]:gap-6 max-[680px]:[&_.skill-group]:min-h-[110px] max-[680px]:[&_.skill-group]:rounded-lg max-[680px]:[&_.skill-group]:p-3 max-[680px]:[&_.skill-group_h3]:mb-3 max-[680px]:[&_.skill-group_h3]:gap-2 max-[680px]:[&_.skill-group_h3]:text-[12px] max-[680px]:[&_.skill-group_h3_svg]:text-[13px] max-[680px]:[&_.skill-group_>div]:gap-2 max-[680px]:[&_.skill-group_>div_span]:gap-1 max-[680px]:[&_.skill-group_>div_span]:px-2 max-[680px]:[&_.skill-group_>div_span]:py-1 max-[680px]:[&_.skill-group_>div_span]:text-[10px] max-[680px]:[&_.skill-group_>div_svg]:text-[12px] max-[680px]:[&_.skill-group-wide]:min-h-[60px] max-[680px]:[&_.skill-group-wide]:gap-3",
  process: "py-[13px] pb-[35px] [&_.section-heading]:mb-[17px] [&_.process-steps]:relative [&_.process-steps]:grid [&_.process-steps]:grid-cols-4 [&_.process-steps]:gap-2 [&_.process-steps_article]:relative [&_.process-steps_article]:flex [&_.process-steps_article]:flex-col [&_.process-steps_article]:items-center [&_.process-steps_article]:gap-[6px] [&_.process-steps_article]:text-center [&_.process-steps_b]:relative [&_.process-steps_b]:z-[1] [&_.process-steps_b]:grid [&_.process-steps_b]:size-7 [&_.process-steps_b]:place-items-center [&_.process-steps_b]:rounded-full [&_.process-steps_b]:border [&_.process-steps_b]:border-[#896cff] [&_.process-steps_b]:bg-[#121126] [&_.process-steps_b]:text-[7px] [&_.process-steps_b]:text-[#ded8ff] [&_.process-steps_b]:shadow-[0_0_13px_rgba(137,108,255,.38)] [&_.process-steps_strong]:text-[8px] [&_.process-steps_strong]:text-[#e7e3f7] [&_.process-steps_span]:max-w-[140px] [&_.process-steps_span]:text-[6px] [&_.process-steps_span]:leading-[1.4] [&_.process-steps_span]:text-[#8e8ba6] [&_.process-steps]:before:absolute [&_.process-steps]:before:left-[8%] [&_.process-steps]:before:right-[8%] [&_.process-steps]:before:top-[13px] [&_.process-steps]:before:h-px [&_.process-steps]:before:bg-[linear-gradient(90deg,#925cff,#5367ff,#36d6da)] [&_.process-steps]:before:content-[''] min-[1100px]:py-[15px] min-[1100px]:[&_.section-heading]:mb-5 min-[1100px]:[&_.process-steps]:gap-[18px] min-[1100px]:[&_.process-steps]:before:top-7 min-[1100px]:[&_.process-steps_article]:gap-3 min-[1100px]:[&_.process-steps_b]:size-[58px] min-[1100px]:[&_.process-steps_b]:text-[13px] min-[1100px]:[&_.process-steps_strong]:text-base min-[1100px]:[&_.process-steps_span]:max-w-[270px] min-[1100px]:[&_.process-steps_span]:text-xs max-[680px]:py-[10px] max-[680px]:[&_.section-heading]:mb-[10px] max-[680px]:[&_.section-heading_h2]:text-sm max-[680px]:[&_.process-steps]:grid-cols-2 max-[680px]:[&_.process-steps]:gap-4 max-[680px]:[&_.process-steps]:before:hidden max-[680px]:[&_.process-steps]:before:top-[9px] max-[680px]:[&_.process-steps]:before:left-[7%] max-[680px]:[&_.process-steps]:before:right-[7%] max-[680px]:[&_.process-steps_article]:gap-1 max-[680px]:[&_.process-steps_b]:size-[19px] max-[680px]:[&_.process-steps_b]:text-[12px] max-[680px]:[&_.process-steps_strong]:text-[12px] max-[680px]:[&_.process-steps_span]:max-w-[140px] max-[680px]:[&_.process-steps_span]:text-[10px] max-[680px]:[&_.process-steps_span]:leading-[1.35]",
  process: "py-[13px] pb-[35px] [&_.section-heading]:mb-[17px] [&_.process-steps]:relative [&_.process-steps]:grid [&_.process-steps]:grid-cols-4 [&_.process-steps]:gap-2 [&_.process-steps_article]:relative [&_.process-steps_article]:flex [&_.process-steps_article]:flex-col [&_.process-steps_article]:items-center [&_.process-steps_article]:gap-[6px] [&_.process-steps_article]:text-center [&_.process-steps_b]:relative [&_.process-steps_b]:z-[1] [&_.process-steps_b]:grid [&_.process-steps_b]:size-7 [&_.process-steps_b]:place-items-center [&_.process-steps_b]:rounded-full [&_.process-steps_b]:border [&_.process-steps_b]:border-[#896cff] [&_.process-steps_b]:bg-[#121126] [&_.process-steps_b]:text-[7px] [&_.process-steps_b]:text-[#ded8ff] [&_.process-steps_b]:shadow-[0_0_13px_rgba(137,108,255,.38)] [&_.process-steps_strong]:text-[8px] [&_.process-steps_strong]:text-[#e7e3f7] [&_.process-steps_span]:max-w-[140px] [&_.process-steps_span]:text-[6px] [&_.process-steps_span]:leading-[1.4] [&_.process-steps_span]:text-[#8e8ba6] [&_.process-steps]:before:absolute [&_.process-steps]:before:left-[8%] [&_.process-steps]:before:right-[8%] [&_.process-steps]:before:top-[13px] [&_.process-steps]:before:h-px [&_.process-steps]:before:bg-[linear-gradient(90deg,#925cff,#5367ff,#36d6da)] [&_.process-steps]:before:content-[''] min-[1100px]:py-[15px] min-[1100px]:[&_.section-heading]:mb-5 min-[1100px]:[&_.process-steps]:gap-[18px] min-[1100px]:[&_.process-steps]:before:top-7 min-[1100px]:[&_.process-steps_article]:gap-3 min-[1100px]:[&_.process-steps_b]:size-[58px] min-[1100px]:[&_.process-steps_b]:text-[13px] min-[1100px]:[&_.process-steps_strong]:text-base min-[1100px]:[&_.process-steps_span]:max-w-[270px] min-[1100px]:[&_.process-steps_span]:text-xs max-[680px]:py-[10px] max-[680px]:[&_.section-heading]:mb-[10px] max-[680px]:[&_.section-heading_h2]:text-sm max-[680px]:[&_.process-steps]:grid-cols-2 max-[680px]:[&_.process-steps]:gap-4 max-[680px]:[&_.process-steps]:before:hidden max-[680px]:[&_.process-steps]:before:top-[9px] max-[680px]:[&_.process-steps]:before:left-[7%] max-[680px]:[&_.process-steps]:before:right-[7%] max-[680px]:[&_.process-steps_article]:gap-1 max-[680px]:[&_.process-steps_b]:size-[19px] max-[680px]:[&_.process-steps_b]:text-[12px] max-[680px]:[&_.process-steps_strong]:text-[12px] max-[680px]:[&_.process-steps_span]:max-w-[140px] max-[680px]:[&_.process-steps_span]:text-[10px] max-[680px]:[&_.process-steps_span]:leading-[1.35]",
  location: "relative flex min-h-[186px] items-center bg-[#090d25] bg-[url('/57a654de-35ba-47bf-9163-e7a6811d9332.png')] bg-cover bg-[position:center_48%] px-[10px] py-8 before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(3,5,19,.94),rgba(4,6,20,.69)_47%,rgba(4,6,20,.13))] before:content-[''] [&>div]:relative [&>div]:max-w-[510px] [&_h2]:text-[clamp(22px,2.6vw,31px)] [&_.eyebrow]:text-[7px] [&_div>p:not(.eyebrow)]:mt-[7px] [&_div>p:not(.eyebrow)]:max-w-[300px] [&_div>p:not(.eyebrow)]:text-[8px] [&_div>p:not(.eyebrow)]:leading-[1.5] [&_div>p:not(.eyebrow)]:text-[#c0bdd4] [&_.location-pills]:mt-[10px] [&_.location-pills]:flex [&_.location-pills]:flex-wrap [&_.location-pills]:gap-[5px] [&_.location-pills_span]:inline-flex [&_.location-pills_span]:items-center [&_.location-pills_span]:gap-[5px] [&_.location-pills_span]:rounded-[7px] [&_.location-pills_span]:border [&_.location-pills_span]:border-[rgba(155,133,255,.3)] [&_.location-pills_span]:bg-[rgba(15,15,39,.76)] [&_.location-pills_span]:px-[7px] [&_.location-pills_span]:py-[5px] [&_.location-pills_span]:text-[6px] [&_.location-pills_span]:text-[#e0dcf2] [&_.location-pills_svg]:text-[8px] [&_.location-pills_svg]:text-[#a88aff] min-[1100px]:min-h-0 min-[1100px]:px-5 min-[1100px]:py-6 [&>div]:min-[1100px]:max-w-[900px] [&_.eyebrow]:min-[1100px]:text-xs [&_h2]:min-[1100px]:text-[clamp(52px,3.5vw,68px)] [&_div>p:not(.eyebrow)]:min-[1100px]:mt-[17px] [&_div>p:not(.eyebrow)]:min-[1100px]:max-w-[660px] [&_div>p:not(.eyebrow)]:min-[1100px]:text-[15px] [&_.location-pills]:min-[1100px]:mt-[22px] [&_.location-pills]:min-[1100px]:gap-[10px] [&_.location-pills_span]:min-[1100px]:gap-[10px] [&_.location-pills_span]:min-[1100px]:rounded-[10px] [&_.location-pills_span]:min-[1100px]:px-[15px] [&_.location-pills_span]:min-[1100px]:py-[11px] [&_.location-pills_span]:min-[1100px]:text-[11px] [&_.location-pills_svg]:min-[1100px]:text-[14px] max-[680px]:min-h-0 max-[680px]:bg-[position:center_48%] max-[680px]:px-[10px] max-[680px]:py-[14px] [&_.eyebrow]:max-[680px]:text-[12px] [&_h2]:max-[680px]:text-[17px] [&_div>p:not(.eyebrow)]:max-[680px]:mt-[5px] [&_div>p:not(.eyebrow)]:max-[680px]:max-w-[220px] [&_div>p:not(.eyebrow)]:max-[680px]:text-[12px] [&_.location-pills]:max-[680px]:mt-[7px] [&_.location-pills]:max-[680px]:gap-1 [&_.location-pills_span]:max-[680px]:gap-[3px] [&_.location-pills_span]:max-[680px]:rounded-[5px] [&_.location-pills_span]:max-[680px]:px-[5px] [&_.location-pills_span]:max-[680px]:py-1 [&_.location-pills_span]:max-[680px]:text-[10px] [&_.location-pills_svg]:max-[680px]:text-[12px]",
  contact: "relative mx-auto my-0 grid min-h-[185px] w-full grid-cols-[1.05fr_.95fr] items-center gap-5 overflow-hidden rounded-[15px] border border-[rgba(126,101,238,.36)] bg-[linear-gradient(105deg,rgba(29,24,76,.97),rgba(49,52,148,.91)_65%,rgba(23,67,153,.77)),url('/a09adcbe-cf8c-4d79-94fa-f18e6434d17a.png')] bg-cover bg-center px-[26px] py-[22px] shadow-[0_15px_36px_rgba(57,39,143,.19)] [scroll-margin-top:58px] before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:h-[45%] before:bg-[linear-gradient(0deg,rgba(18,32,92,.38),transparent)] before:content-[''] min-[1100px]:gap-9 min-[1100px]:rounded-[26px] min-[1100px]:px-5 min-[1100px]:py-9 min-[1100px]:[scroll-margin-top:90px] max-[680px]:grid-cols-1 max-[680px]:px-5 max-[680px]:py-5 max-[680px]:gap-5 max-[680px]:rounded-[10px] max-[680px]:[scroll-margin-top:64px] [&_.contact-copy]:relative [&_.contact-copy]:z-[1] [&_.contact-details]:relative [&_.contact-details]:z-[1] [&_.contact-copy_.eyebrow]:text-[7px] [&_.contact-copy_h2]:m-0 [&_.contact-copy_h2]:text-[clamp(21px,2.4vw,29px)] [&_.contact-copy_h2]:font-bold [&_.contact-copy_h2]:leading-[1.12] [&_.contact-copy_h2]:tracking-[-.04em] [&_.contact-copy_h2]:text-[#f3f0ff] [&_.contact-copy>p:not(.eyebrow)]:my-[8px] [&_.contact-copy>p:not(.eyebrow)]:mb-[10px] [&_.contact-copy>p:not(.eyebrow)]:max-w-[380px] [&_.contact-copy>p:not(.eyebrow)]:text-[8px] [&_.contact-copy>p:not(.eyebrow)]:leading-[1.5] [&_.contact-copy>p:not(.eyebrow)]:text-[#d0cce6] [&_.contact-cta]:inline-flex [&_.contact-cta]:min-h-[25px] [&_.contact-cta]:items-center [&_.contact-cta]:gap-[6px] [&_.contact-cta]:rounded-md [&_.contact-cta]:bg-white [&_.contact-cta]:px-[9px] [&_.contact-cta]:text-[7px] [&_.contact-cta]:font-bold [&_.contact-cta]:text-[#17142b] [&_.contact-details]:flex [&_.contact-details]:flex-col [&_.contact-details]:gap-[7px] [&_.contact-details>a]:flex [&_.contact-details>a]:min-h-[35px] [&_.contact-details>a]:min-w-0 [&_.contact-details>a]:items-center [&_.contact-details>a]:gap-2 [&_.contact-details>a]:rounded-[7px] [&_.contact-details>a]:border [&_.contact-details>a]:border-[rgba(160,145,255,.22)] [&_.contact-details>a]:bg-[rgba(13,14,49,.5)] [&_.contact-details>a]:px-[9px] [&_.contact-details>a]:py-[6px] [&_.contact-details>div]:flex [&_.contact-details>div]:min-h-[35px] [&_.contact-details>div]:min-w-0 [&_.contact-details>div]:items-center [&_.contact-details>div]:gap-2 [&_.contact-details>div]:rounded-[7px] [&_.contact-details>div]:border [&_.contact-details>div]:border-[rgba(160,145,255,.22)] [&_.contact-details>div]:bg-[rgba(13,14,49,.5)] [&_.contact-details>div]:px-[9px] [&_.contact-details>div]:py-[6px] [&_.contact-details_svg]:flex-none [&_.contact-details_svg]:text-[11px] [&_.contact-details_svg]:text-[#b4a0ff] [&_.contact-details_span]:flex [&_.contact-details_span]:min-w-0 [&_.contact-details_span]:flex-col [&_.contact-details_span]:gap-[3px] [&_.contact-details_span]:overflow-wrap-anywhere [&_.contact-details_span]:text-[7px] [&_.contact-details_span]:text-[#f1efff] [&_.contact-details_small]:text-[6px] [&_.contact-details_small]:text-[#aaa7ca] min-[1100px]:[&_.contact-copy_.eyebrow]:text-xs min-[1100px]:[&_.contact-copy_h2]:text-[clamp(48px,3vw,58px)] min-[1100px]:[&_.contact-copy>p:not(.eyebrow)]:my-5 min-[1100px]:[&_.contact-copy>p:not(.eyebrow)]:mb-[25px] min-[1100px]:[&_.contact-copy>p:not(.eyebrow)]:max-w-[650px] min-[1100px]:[&_.contact-copy>p:not(.eyebrow)]:text-[15px] min-[1100px]:[&_.contact-copy>p:not(.eyebrow)]:leading-[1.6] min-[1100px]:[&_.contact-cta]:min-h-12 min-[1100px]:[&_.contact-cta]:gap-[10px] min-[1100px]:[&_.contact-cta]:rounded-[9px] min-[1100px]:[&_.contact-cta]:px-[18px] min-[1100px]:[&_.contact-cta]:text-[13px] min-[1100px]:[&_.contact-cta_svg]:text-[11px] min-[1100px]:[&_.contact-details]:gap-[15px] min-[1100px]:[&_.contact-details>a]:min-h-[78px] min-[1100px]:[&_.contact-details>a]:gap-4 min-[1100px]:[&_.contact-details>a]:rounded-xl min-[1100px]:[&_.contact-details>a]:px-5 min-[1100px]:[&_.contact-details>a]:py-[15px] min-[1100px]:[&_.contact-details>div]:min-h-[78px] min-[1100px]:[&_.contact-details>div]:gap-4 min-[1100px]:[&_.contact-details>div]:rounded-xl min-[1100px]:[&_.contact-details>div]:px-5 min-[1100px]:[&_.contact-details>div]:py-[15px] min-[1100px]:[&_.contact-details_svg]:text-[23px] min-[1100px]:[&_.contact-details_span]:gap-[6px] min-[1100px]:[&_.contact-details_span]:text-[13px] min-[1100px]:[&_.contact-details_small]:text-[11px] max-[680px]:[&_.contact-copy_.eyebrow]:text-[12px] max-[680px]:[&_.contact-copy_h2]:text-sm max-[680px]:[&_.contact-copy>p:not(.eyebrow)]:my-[5px] max-[680px]:[&_.contact-copy>p:not(.eyebrow)]:mb-[7px] max-[680px]:[&_.contact-copy>p:not(.eyebrow)]:text-[12px] max-[680px]:[&_.contact-copy>p:not(.eyebrow)]:leading-[1.42] max-[680px]:[&_.contact-cta]:min-h-10 max-[680px]:[&_.contact-cta]:gap-1 max-[680px]:[&_.contact-cta]:rounded max-[680px]:[&_.contact-cta]:px-[6px] max-[680px]:[&_.contact-cta]:text-[12px] max-[680px]:[&_.contact-cta_svg]:text-[10px] max-[680px]:[&_.contact-details]:gap-[5px] max-[680px]:[&_.contact-details>a]:min-h-[54px] max-[680px]:[&_.contact-details>a]:gap-[5px] max-[680px]:[&_.contact-details>a]:rounded-[5px] max-[680px]:[&_.contact-details>a]:px-3 max-[680px]:[&_.contact-details>a]:py-2 max-[680px]:[&_.contact-details>div]:min-h-[54px] max-[680px]:[&_.contact-details>div]:gap-[5px] max-[680px]:[&_.contact-details>div]:rounded-[5px] max-[680px]:[&_.contact-details>div]:px-3 max-[680px]:[&_.contact-details>div]:py-2 max-[680px]:[&_.contact-details_svg]:text-[14px] max-[680px]:[&_.contact-details_span]:gap-1 max-[680px]:[&_.contact-details_span]:text-[11px] max-[680px]:[&_.contact-details_small]:text-[10px]",
  footer: "mx-auto mt-[15px] w-[calc(100%-50px)] bg-[#04040d] min-[1100px]:w-[calc(100%-40px)] max-[680px]:w-[calc(100%-20px)] [&_.footer-main]:flex [&_.footer-main]:min-h-12 [&_.footer-main]:items-center [&_.footer-main]:justify-between [&_.footer-main]:gap-3 [&_.footer-main]:border-b [&_.footer-main]:border-[rgba(131,116,206,.18)] [&_.footer-brand_img]:h-auto [&_.footer-brand_img]:w-7 [&_.footer-main_nav]:gap-3 [&_.footer-main_nav_button]:text-[7px] [&_.footer-socials]:flex [&_.footer-socials]:items-center [&_.footer-socials]:gap-[9px] [&_.footer-socials_a]:text-[10px] [&_.footer-socials_a]:text-[#a9a5c0] [&_.footer-socials_a:hover]:text-[#28dafa] [&_.footer-bottom]:flex [&_.footer-bottom]:min-h-[29px] [&_.footer-bottom]:items-center [&_.footer-bottom]:justify-center [&_.footer-bottom]:gap-[6px] [&_.footer-bottom]:text-[6px] [&_.footer-bottom]:text-[#77748d] [&_.footer-bottom_span+span]:before:mr-[6px] [&_.footer-bottom_span+span]:before:content-['·'] min-[1100px]:[&_.footer-main_nav]:gap-[27px] min-[1100px]:[&_.footer-main_nav_button]:px-0 min-[1100px]:[&_.footer-main_nav_button]:py-[10px] min-[1100px]:[&_.footer-main_nav_button]:text-[15px] min-[1100px]:[&_.footer-main_nav_button.active]:rounded-[9px] min-[1100px]:[&_.footer-main_nav_button.active]:bg-[linear-gradient(110deg,#9c6bff,#6655ff)] min-[1100px]:[&_.footer-main_nav_button.active]:px-[17px] min-[1100px]:[&_.footer-main_nav_button.active]:py-[10px] min-[1100px]:[&_.footer-main_nav_button.active]:text-white min-[1100px]:[&_.footer-main_nav_button.active]:shadow-[0_0_14px_rgba(117,87,255,.36)] min-[1100px]:[&_.footer-brand_img]:w-[52px] min-[1100px]:[&_.footer-main]:min-h-[170px] min-[1100px]:[&_.footer-main]:gap-[22px] min-[1100px]:[&_.footer-socials]:gap-4 min-[1100px]:[&_.footer-socials_a]:text-lg min-[1100px]:[&_.footer-bottom]:min-h-[95px] min-[1100px]:[&_.footer-bottom]:gap-3 min-[1100px]:[&_.footer-bottom]:text-[10px] max-[680px]:[&_.footer-main]:min-h-[64px] max-[680px]:[&_.footer-main]:flex-wrap max-[680px]:[&_.footer-main]:justify-center max-[680px]:[&_.footer-main]:gap-[5px] max-[680px]:[&_.footer-brand]:gap-1 max-[680px]:[&_.footer-brand_img]:w-[30px] max-[680px]:[&_.footer-brand_.brand-copy_strong]:text-[12px] max-[680px]:[&_.footer-brand_.brand-copy_small]:text-[10px] max-[680px]:[&_.footer-main_nav]:flex-wrap max-[680px]:[&_.footer-main_nav]:justify-center max-[680px]:[&_.footer-main_nav]:gap-[5px] max-[680px]:[&_.footer-main_nav_button]:px-0 max-[680px]:[&_.footer-main_nav_button]:py-[5px] max-[680px]:[&_.footer-main_nav_button]:text-[10px] max-[680px]:[&_.footer-socials]:gap-[5px] max-[680px]:[&_.footer-socials_a]:text-[13px] max-[680px]:[&_.footer-bottom]:min-h-8 max-[680px]:[&_.footer-bottom]:gap-[3px] max-[680px]:[&_.footer-bottom]:text-[10px] max-[680px]:[&_.footer-bottom_span+span]:before:mr-[3px] max-[350px]:[&_.footer-main_nav]:gap-1",
};

function scrollToSection(section) {
  const target = document.querySelector(`[data-section="${section}"]`);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame;

    const updateActiveSection = () => {
      frame = undefined;
      const activationPoint = window.scrollY + Math.min(180, Math.max(70, window.innerHeight * 0.14));
      let currentSection = "home";

      navigationItems.forEach(({ section }) => {
        const target = document.querySelector(`[data-section="${section}"]`);

        if (target && target.getBoundingClientRect().top + window.scrollY <= activationPoint) {
          currentSection = section;
        }
      });

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return activeSection;
}

function SectionNavigation() {
  const activeSection = useActiveSection();

  return (
    <>
      {navigationItems.map(({ section, label }) => (
        <button
          key={section}
          className={activeSection === section ? "active" : undefined}
          type="button"
          aria-current={activeSection === section ? "location" : undefined}
          onClick={() => scrollToSection(section)}
        >
          {label}
        </button>
      ))}
    </>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={ui.header}>
      <div className={ui.navShell}>
        <button className={ui.brand} type="button" onClick={() => scrollToSection("home")} aria-label="Muhammad Suliman Meer, home">
          <Image className={ui.brandImage} src="/logo.png" alt="" width={1238} height={515} priority />
          <span className={ui.brandCopy}>
            <strong>Suliman Meer</strong>
            <small>Full Stack Developer</small>
          </span>
        </button>
        <nav className={ui.desktopNav} aria-label="Main navigation">
          <SectionNavigation />
        </nav>
        <a className={ui.headerDownload} href="/SulimanMeerCV.pdf" download="SulimanMeerCV.pdf">
          Download CV <FaDownload />
        </a>
        <button
          className={ui.menuToggle}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        {menuOpen && (
          <nav className={ui.mobileNav} aria-label="Main navigation">
            <SectionNavigation />
            <a href="/SulimanMeerCV.pdf" download="SulimanMeerCV.pdf" onClick={() => setMenuOpen(false)}>
              <FaDownload /> Download CV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <>
      <section className={ui.hero} data-section="home">
        <div className={ui.heroContent}>
          <p className={`${ui.eyebrow} ${ui.heroEyebrow}`}><span /> Open to new projects · Lahore, PK</p>
          <h1 className={ui.heroTitle}>Muhammad<br /><span className={ui.gradientText}>Suliman Meer</span></h1>
          <p className={ui.heroDescription}>
            I build modern web applications with Python, Django, FastAPI, Next.js and React —
            from designing APIs and databases to shipping responsive, user-friendly interfaces.
          </p>
          <div className={ui.heroActions}>
            <button className={`${ui.button} ${ui.buttonPrimary}`} type="button" onClick={() => scrollToSection("projects")}>
              View My Projects <FaArrowRight />
            </button>
            <a className={`${ui.button} ${ui.buttonOutline}`} href="/SulimanMeerCV.pdf" download="SulimanMeerCV.pdf">
              Download CV
            </a>
          </div>
          <div className={ui.heroTech} aria-label="Technologies">
            <span><FaPython /> Python</span>
            <span><b className={ui.techMark}>dj</b> Django</span>
            <span><b className={`${ui.techMark} ${ui.fastApiMark}`}>ϟ</b> FastAPI</span>
            <span><b className={`${ui.techMark} ${ui.nextMark}`}>N</b> Next.js</span>
            <span><FaReact /> React.js</span>
          </div>
          <a className={ui.heroPhone} href="tel:+923117480168"><FaPhoneAlt /> +92 311 7480168</a>
        </div>
        <div className={ui.heroStack} aria-label="Backend and frontend technologies">
          <div className={ui.heroFloat}><i /> Backend <b>FastAPI</b></div>
          <div className={ui.heroFloat}><i /> Backend <b>Django</b></div>
          <div className={ui.heroFloat}><i /> Frontend <b>Next.js</b></div>
          <div className={ui.heroFloat}><i /> Frontend <b>React</b></div>
        </div>
        <div className={ui.heroTerminal}>
          <div className="terminal-dots"><i /><i /><i /><span>api.py</span></div>
          <code><b>def</b> build_app():<br />&nbsp; return <em>&quot;better web&quot;</em></code>
        </div>
      </section>
      <div className={ui.ticker} aria-label="Technology stack">
        <span>Python</span><b>✦</b><span>Django</span><b>✦</b><span>Django REST Framework</span><b>✦</b>
        <span>FastAPI</span><b>✦</b><span>Next.js</span><b>✦</b><span>React.js</span><b>✦</b><span>PostgreSQL</span>
      </div>
    </>
  );
}

function About() {
  return (
    <section className={ui.aboutSection} data-section="about">
      <div className={ui.portraitWrap}>
        <Image
          className={ui.portrait}
          src="/48924a81-ffc2-4e42-9548-9d5d96a81a23.png"
          alt="Muhammad Suliman Meer working at his laptop"
          width={1214}
          height={940}
          sizes="(max-width: 680px) 40vw, 640px"
          unoptimized
        />
        <span className={ui.portraitTag}><FaLaptopCode /> Full Stack Developer</span>
      </div>
      <div className={ui.aboutCopy}>
        <p className={ui.eyebrow}>About Me</p>
        <h2>Building useful web <span className={ui.gradientText}>applications with Python and Next.js.</span></h2>
        <p>
          I am a Computer Science graduate and Full Stack Developer who enjoys turning ideas
          and requirements into working web applications.
        </p>
        <p>
          I work with Python, Django, Django REST Framework, FastAPI, Next.js, React.js and SQL
          databases — building APIs, authentication, responsive pages and dashboards.
        </p>
        <p>
          I have worked on real-world projects for UK-based clients, contributing to website
          development, API integration and improving existing applications.
        </p>
        <div className="about-info-grid">
          <article>
            <small>EDUCATION</small>
            <strong>BS in Computer Science</strong>
            <span>University of Baltistan · 2022–2025</span>
          </article>
          <article>
            <small>FINAL YEAR PROJECT</small>
            <strong>Sulli Shopping Center</strong>
            <span>Full-stack e-commerce platform</span>
          </article>
        </div>
        <div className="value-pills">
          <span>Clean Code</span><span>Best Practices</span><span>Problem Solver</span><span>Team Player</span>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className={`${ui.contentSection} ${ui.experience}`} data-section="experience">
      <div className={ui.sectionHeading}>
        <p className={ui.eyebrow}>Work Experience</p>
        <h2>Professional Experience</h2>
      </div>
      <article className={ui.experienceCard}>
        <div className={ui.experienceDetails}>
          <div className={ui.companyRow}>
            <Image className="size-7 rounded-md object-cover min-[1100px]:size-[54px] min-[1100px]:rounded-[9px] max-[680px]:size-[17px] max-[680px]:rounded" src="/4xcode-logo.webp" alt="4xCode logo" width={42} height={42} />
            <div><strong>Full Stack Developer</strong><span>4xCode Software House</span></div>
            <small>March 2026 — Present</small>
          </div>
          <p>
            I develop and maintain web applications for different projects and UK-based clients.
            I build APIs, handle databases and implement application logic with Python, Django,
            Django REST Framework and FastAPI.
          </p>
          <p>
            I also create responsive pages, reusable components and dynamic interfaces with Next.js
            and React.js, alongside API integration and debugging.
          </p>
          <div className="experience-tags"><span>Real World Projects</span><span>UK Clients</span><span>Clean Code</span><span>Team Collaboration</span></div>
        </div>
        <div className={ui.experiencePhoto}>
          <Image
            className="block h-full min-h-[130px] w-full rounded-[9px] border border-[rgba(91,128,255,.6)] object-cover min-[1100px]:min-h-[390px] min-[1100px]:rounded-[15px] max-[680px]:min-h-[190px] max-[680px]:rounded-[6px]"
            src="/3302d5dd-7176-45ba-a988-a4a3050303e2 - Copy.png"
            alt="Laptop displaying code beside a plant"
            width={1000}
            height={524}
            sizes="(max-width: 680px) 100vw, 46vw"
            unoptimized
          />
          <div className="absolute bottom-[5px] right-[5px] w-[58%] rounded-[7px] border border-[rgba(140,117,255,.52)] bg-[rgba(7,8,24,.91)] px-2 py-[6px] shadow-[0_0_15px_rgba(93,84,255,.25)] min-[1100px]:right-[10px] min-[1100px]:bottom-[10px] min-[1100px]:rounded-[11px] min-[1100px]:px-[15px] min-[1100px]:py-3 max-[680px]:right-[3px] max-[680px]:bottom-[3px] max-[680px]:w-[66%] max-[680px]:rounded max-[680px]:p-1">
            <div className="mb-[6px] flex items-center gap-1 min-[1100px]:mb-3 min-[1100px]:gap-2 max-[680px]:mb-0.5 max-[680px]:gap-0.5"><i className="size-[5px] rounded-full bg-[#fc7587] min-[1100px]:size-[9px] max-[680px]:size-[3px]" /><i className="size-[5px] rounded-full bg-[#ffd45e] min-[1100px]:size-[9px] max-[680px]:size-[3px]" /><i className="size-[5px] rounded-full bg-[#5ee0b2] min-[1100px]:size-[9px] max-[680px]:size-[3px]" /><span className="ml-auto text-[6px] text-[#9999ba] min-[1100px]:text-[11px] max-[680px]:text-[9px]">api.py</span></div>
            <code><b>GET</b> /api/v1/projects<br /><em>status</em>: <strong>200 OK</strong></code>
          </div>
        </div>
      </article>
      <div className={ui.experienceHighlights}>
        <article><b>01</b><strong>Backend &amp; APIs</strong><span>REST APIs with Django and FastAPI</span></article>
        <article><b>02</b><strong>Modern frontend</strong><span>Responsive Next.js and React interfaces</span></article>
        <article><b>03</b><strong>Integration</strong><span>Connecting services and third-party tools</span></article>
        <article><b>04</b><strong>Delivery</strong><span>Production-ready websites and applications</span></article>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className={`${ui.contentSection} ${ui.projects}`} data-section="projects">
      <div className={`${ui.sectionHeading} ${ui.projectsHeading}`}>
        <p className={ui.eyebrow}>Selected Projects</p>
        <h2>Projects built from backend logic<br /><span className={ui.gradientText}>to polished interfaces.</span></h2>
        <p className={ui.sectionSubtitle}>E-commerce, APIs and production websites.</p>
      </div>
      <div className={ui.projectGrid}>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer"><Image src="/sulli.png" alt="Sulli Shopping Center website" width={1920} height={896} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Sulli Shopping Center</h3><div className={ui.projectTags}><span>Django</span><span>React</span><span>PostgreSQL</span></div><p>A complete e-commerce platform with product variants, cart, checkout and admin panel.</p><a className={ui.projectLink} href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://voguefixmymotor.co.uk/" target="_blank" rel="noreferrer"><Image src="/vogue.png" alt="Vogue Fix My Motor website" width={1892} height={860} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Vogue Fix My Motor</h3><div className={ui.projectTags}><span>Next.js</span><span>Tailwind CSS</span><span>API</span></div><p>A website for a UK-based automobile business with dynamic content and a modern UI.</p><a className={ui.projectLink} href="https://voguefixmymotor.co.uk/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://voguemercedesdevelopmentengines.vercel.app/" target="_blank" rel="noreferrer"><Image src="/voguemercedies.png" alt="Vogue Mercedes website" width={1896} height={856} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Vogue Mercedes Engines</h3><div className={ui.projectTags}><span>Next.js</span><span>Tailwind CSS</span><span>API</span></div><p>Mercedes engine service centre with repair booking and customer management.</p><a className={ui.projectLink} href="https://voguemercedesdevelopmentengines.vercel.app/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://voguevanengines.co.uk/" target="_blank" rel="noreferrer"><Image src="/voguevan.png" alt="Vogue Vans website" width={1920} height={872} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Vogue Vans</h3><div className={ui.projectTags}><span>Next.js</span><span>Tailwind CSS</span><span>API</span></div><p>Premium van sales and maintenance website with service booking and engine sales.</p><a className={ui.projectLink} href="https://voguevanengines.co.uk/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://rangeroverrepairs-test-development.vercel.app/" target="_blank" rel="noreferrer"><Image src="/range.png" alt="Range Rover Repairs website" width={1920} height={878} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Range Rover Repairs</h3><div className={ui.projectTags}><span>Next.js</span><span>Tailwind CSS</span><span>API</span></div><p>Vehicle repair and maintenance platform with service booking and tracking.</p><a className={ui.projectLink} href="https://rangeroverrepairs-test-development.vercel.app/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://voguefixmymotor.co.uk/blog" target="_blank" rel="noreferrer"><Image src="/blogs.png" alt="Blogs API Management website" width={1920} height={880} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Blogs API Management</h3><div className={ui.projectTags}><span>Django</span><span>Python</span><span>PostgreSQL</span></div><p>Blog platform with API, admin panel and content management system.</p><a className={ui.projectLink} href="https://voguefixmymotor.co.uk/blog" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={ui.projectCard}>
          <a className={ui.projectImage} href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer"><Image src="/gallery.png" alt="Image Gallery application" width={1920} height={880} sizes="(max-width: 680px) 50vw, 30vw" unoptimized /></a>
          <div className={ui.projectContent}><h3>Image Gallery App</h3><div className={ui.projectTags}><span>React</span><span>Tailwind CSS</span><span>Responsive</span></div><p>A personal photo gallery with search, categories and a clean layout.</p><a className={ui.projectLink} href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer">View Project <FaArrowRight /></a></div>
        </article>
        <article className={`${ui.projectCard} ${ui.projectComing}`}>
          <button className={ui.comingImage} type="button" onClick={() => scrollToSection("contact")}>
            <b><FaArrowRight /></b><strong>More Projects</strong><span>New builds are on the way — check back soon.</span><small>Coming Soon</small>
          </button>
        </article>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className={`${ui.contentSection} ${ui.skills}`} data-section="skills">
      <div className={ui.sectionHeading}>
        <p className={ui.eyebrow}>Technical Skills</p>
        <h2>Tools and technologies I use.</h2>
      </div>
      <div className={ui.skillsBoard}>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaCode className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Languages</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>🐍 Python</span><span>🟨 JavaScript</span><span>TypeScript</span><span>C++</span></div></article>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaServer className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Backend</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>Django</span><span>Django REST Framework</span><span>FastAPI</span></div></article>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaLaptopCode className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Frontend</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span><FaReact /> React.js</span><span>Next.js</span><span>Tailwind CSS</span></div></article>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaDatabase className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Databases</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>MySQL</span><span>SQLite</span><span>PostgreSQL</span></div></article>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaBriefcase className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Auth &amp; Payment</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>JWT</span><span>Google OAuth</span><span>JazzCash</span></div></article>
        <article className="min-w-0 min-h-[63px] rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[155px] min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-12 max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaCode className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Tools &amp; Deployment</h3><div className="flex flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>Git</span><span>GitHub</span><span>Docker</span><span>Postman</span><span>Vercel</span><span>GitHub Copilot</span><span>Cursor AI</span></div></article>
        <article className="col-span-full flex min-h-[38px] items-center gap-3 rounded-[9px] border border-[rgba(131,118,215,.18)] bg-[linear-gradient(145deg,rgba(19,19,39,.94),rgba(10,11,22,.96))] p-[9px] min-[1100px]:min-h-[86px] min-[1100px]:gap-6 min-[1100px]:rounded-[14px] min-[1100px]:p-5 max-[680px]:min-h-[29px] max-[680px]:gap-[6px] max-[680px]:rounded-md max-[680px]:p-[6px]"><h3 className="mb-[7px] flex items-center gap-[6px] text-[8px] text-[#e0ddf1] min-[1100px]:mb-[15px] min-[1100px]:gap-3 min-[1100px]:text-[15px] max-[680px]:mb-[5px] max-[680px]:gap-1 max-[680px]:text-[12px]"><FaLaptopCode className="text-[9px] text-[#b39aff] min-[1100px]:text-[17px] max-[680px]:text-[13px]" /> Others</h3><div className="flex flex-1 flex-wrap gap-1 max-[680px]:gap-[3px] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[3px] [&_span]:whitespace-nowrap [&_span]:rounded-full [&_span]:border [&_span]:border-[rgba(139,129,190,.19)] [&_span]:bg-[rgba(10,11,25,.8)] [&_span]:px-[5px] [&_span]:py-[3px] [&_span]:text-[6px] [&_span]:text-[#c1bdd5] [&_svg]:text-[7px] [&_svg]:text-[#67d9ec] min-[1100px]:gap-2 [&_span]:min-[1100px]:gap-[6px] [&_span]:min-[1100px]:px-[10px] [&_span]:min-[1100px]:py-[7px] [&_span]:min-[1100px]:text-[11px] [&_svg]:min-[1100px]:text-[13px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:px-1 max-[680px]:[&_span]:py-0.5 max-[680px]:[&_span]:text-[10px] max-[680px]:[&_svg]:text-[12px]"><span>OOP</span><span>DSA</span><span>Problem Solving</span><span>Team Collaboration</span></div></article>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className={`${ui.contentSection} ${ui.process}`}>
      <div className={ui.sectionHeading}>
        <p className={ui.eyebrow}>My Process</p>
        <h2>Build. Ship. <span className={ui.gradientText}>Improve. Repeat.</span></h2>
      </div>
      <div className="process-steps">
        <article><b>01</b><strong>Understand</strong><span>Requirements, users and constraints — before a single line of code.</span></article>
        <article><b>02</b><strong>Build</strong><span>Clean APIs, solid data models and responsive, reusable UI components.</span></article>
        <article><b>03</b><strong>Ship</strong><span>Tested, reviewed and deployed with a smooth handoff to the client.</span></article>
        <article><b>04</b><strong>Improve</strong><span>Debug, refine and iterate based on real-world feedback.</span></article>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className={ui.location}>
      <div>
        <p className={ui.eyebrow}>Location</p>
        <h2>Coding from the heart<br /><span className={ui.gradientText}>of Lahore, Pakistan.</span></h2>
        <p>Working with UK-based clients remotely — from a timezone and always a message away.</p>
        <div className="location-pills"><span><FaMapMarkerAlt /> Johar Town, Lahore</span><span><FaLaptopCode /> UTC+05:00</span><span><FaCode /> Remote-friendly</span></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <div className="mx-auto w-[calc(100%-20px)] min-[1100px]:w-[calc(100%-40px)]">
      <section className={ui.contact} data-section="contact">
      <div className="contact-copy relative z-[1] [&_.eyebrow]:text-[7px] [&_h2]:m-0 [&_h2]:text-[clamp(21px,2.4vw,29px)] [&_h2]:font-bold [&_h2]:leading-[1.12] [&_h2]:tracking-[-.04em] [&_h2]:text-[#f3f0ff] [&_>p:not(.eyebrow)]:my-[8px] [&_>p:not(.eyebrow)]:mb-[10px] [&_>p:not(.eyebrow)]:max-w-[380px] [&_>p:not(.eyebrow)]:text-[8px] [&_>p:not(.eyebrow)]:leading-[1.5] [&_>p:not(.eyebrow)]:text-[#d0cce6] min-[1100px]:[&_h2]:text-[clamp(48px,3vw,58px)] min-[1100px]:[&_>p:not(.eyebrow)]:my-5 min-[1100px]:[&_>p:not(.eyebrow)]:mb-[25px] min-[1100px]:[&_>p:not(.eyebrow)]:max-w-[650px] min-[1100px]:[&_>p:not(.eyebrow)]:text-[15px] min-[1100px]:[&_>p:not(.eyebrow)]:leading-[1.6] min-[1100px]:[&_.eyebrow]:text-xs max-[680px]:[&_h2]:text-sm max-[680px]:[&_>p:not(.eyebrow)]:my-[5px] max-[680px]:[&_>p:not(.eyebrow)]:mb-[7px] max-[680px]:[&_>p:not(.eyebrow)]:text-[12px] max-[680px]:[&_>p:not(.eyebrow)]:leading-[1.42] max-[680px]:[&_.eyebrow]:text-[12px]">
        <p className={ui.eyebrow}>Contact</p>
        <h2>Have a good problem?<br /><span className={ui.gradientText}>Let&apos;s make something useful.</span></h2>
        <p>Open to building modern web applications, APIs and production websites. Reach out and let us talk about your next project.</p>
        <a className="inline-flex min-h-[25px] items-center gap-[6px] rounded-md bg-white px-[9px] text-[7px] font-bold text-[#17142b] min-[1100px]:min-h-12 min-[1100px]:gap-[10px] min-[1100px]:rounded-[9px] min-[1100px]:px-[18px] min-[1100px]:text-[13px] max-[680px]:min-h-[18px] max-[680px]:gap-1 max-[680px]:rounded max-[680px]:px-[6px] max-[680px]:text-[12px]" href="mailto:sulimanmeersadpara@gmail.com">Get in Touch <FaArrowRight /></a>
      </div>
      <div className="contact-details relative z-[1] flex flex-col gap-[7px] min-[1100px]:gap-[15px] max-[680px]:gap-[5px] [&_a]:flex [&_a]:min-h-[35px] [&_a]:min-w-0 [&_a]:items-center [&_a]:gap-2 [&_a]:rounded-[7px] [&_a]:border [&_a]:border-[rgba(160,145,255,.22)] [&_a]:bg-[rgba(13,14,49,.5)] [&_a]:px-[9px] [&_a]:py-[6px] [&_div]:flex [&_div]:min-h-[35px] [&_div]:min-w-0 [&_div]:items-center [&_div]:gap-2 [&_div]:rounded-[7px] [&_div]:border [&_div]:border-[rgba(160,145,255,.22)] [&_div]:bg-[rgba(13,14,49,.5)] [&_div]:px-[9px] [&_div]:py-[6px] [&_svg]:flex-none [&_svg]:text-[11px] [&_svg]:text-[#b4a0ff] [&_span]:flex [&_span]:min-w-0 [&_span]:flex-col [&_span]:gap-[3px] [&_span]:[overflow-wrap:anywhere] [&_span]:text-[7px] [&_span]:text-[#f1efff] [&_small]:text-[6px] [&_small]:text-[#aaa7ca] min-[1100px]:[&_a]:min-h-[78px] min-[1100px]:[&_a]:gap-4 min-[1100px]:[&_a]:rounded-xl min-[1100px]:[&_a]:px-5 min-[1100px]:[&_a]:py-[15px] min-[1100px]:[&_div]:min-h-[78px] min-[1100px]:[&_div]:gap-4 min-[1100px]:[&_div]:rounded-xl min-[1100px]:[&_div]:px-5 min-[1100px]:[&_div]:py-[15px] min-[1100px]:[&_svg]:text-[23px] min-[1100px]:[&_span]:gap-[6px] min-[1100px]:[&_span]:text-[13px] min-[1100px]:[&_small]:text-[11px] max-[680px]:[&_a]:min-h-[26px] max-[680px]:[&_a]:gap-[5px] max-[680px]:[&_a]:rounded-[5px] max-[680px]:[&_a]:px-[6px] max-[680px]:[&_a]:py-1 max-[680px]:[&_div]:min-h-[26px] max-[680px]:[&_div]:gap-[5px] max-[680px]:[&_div]:rounded-[5px] max-[680px]:[&_div]:px-[6px] max-[680px]:[&_div]:py-1 max-[680px]:[&_svg]:text-[14px] max-[680px]:[&_span]:gap-0.5 max-[680px]:[&_span]:text-[11px] max-[680px]:[&_small]:text-[10px]">
        <a href="mailto:sulimanmeersadpara@gmail.com"><FaEnvelope /><span><small>Email</small>sulimanmeersadpara@gmail.com</span></a>
        <a href="tel:+923117480168"><FaPhoneAlt /><span><small>Phone</small>+92 311 7480168</span></a>
        <div><FaMapMarkerAlt /><span><small>Location</small>Johar Town, Lahore</span></div>
      </div>
      </section>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className={ui.footer}>
      <div className="footer-main flex min-h-12 items-center justify-between gap-3 border-b border-[rgba(131,116,206,.18)] min-[1100px]:min-h-[170px] min-[1100px]:gap-[22px] max-[680px]:min-h-[44px] max-[680px]:gap-[5px]">
        <button className={`${ui.brand} footer-brand group`} type="button" onClick={() => scrollToSection("home")}>
          <Image className="h-auto w-7 min-[1100px]:w-[52px] max-[680px]:w-[30px]" src="/logo.png" alt="" width={1238} height={515} />
          <span className="flex flex-col gap-0.5 whitespace-nowrap [&_strong]:text-[9px] [&_strong]:font-bold [&_strong]:text-[#f1efff] [&_small]:text-[7px] [&_small]:text-[#aaa7c4] min-[1100px]:gap-1 [&_strong]:min-[1100px]:text-base [&_small]:min-[1100px]:text-xs max-[680px]:gap-px [&_strong]:max-[680px]:text-[12px] [&_small]:max-[680px]:text-[10px]"><strong>Muhammad Suliman Meer</strong><small>Full Stack Developer</small></span>
        </button>
        <nav className="footer-main-nav flex items-center gap-3 [&_button]:relative [&_button]:border-0 [&_button]:bg-transparent [&_button]:py-[5px] [&_button]:text-[7px] [&_button]:text-[#cbc8dc] [&_button:hover]:text-[#c2b0ff] [&_button.active]:rounded-md [&_button.active]:bg-[linear-gradient(110deg,#9c6bff,#6655ff)] [&_button.active]:px-[9px] [&_button.active]:py-[5px] [&_button.active]:text-white [&_button.active]:shadow-[0_0_14px_rgba(117,87,255,.36)] min-[1100px]:gap-[27px] min-[1100px]:[&_button]:px-0 min-[1100px]:[&_button]:py-[10px] min-[1100px]:[&_button]:text-[15px] min-[1100px]:[&_button.active]:rounded-[9px] min-[1100px]:[&_button.active]:px-[17px] min-[1100px]:[&_button.active]:py-[10px] max-[680px]:gap-[5px] max-[680px]:[&_button]:px-0 max-[680px]:[&_button]:py-[5px] max-[680px]:[&_button]:text-[10px] max-[350px]:gap-1" aria-label="Footer navigation"><SectionNavigation /></nav>
        <div className="footer-socials flex items-center gap-[9px] [&_a]:text-[10px] [&_a]:text-[#a9a5c0] [&_a:hover]:text-[#28dafa] min-[1100px]:gap-4 min-[1100px]:[&_a]:text-lg max-[680px]:gap-[5px] max-[680px]:[&_a]:text-[13px]">
          <a href="https://github.com/sulimanmeersadpara" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/salman-meer-07b48b365/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <div className="footer-bottom flex min-h-[29px] items-center justify-center gap-[6px] text-[6px] text-[#77748d] [&_span+span]:before:mr-[6px] [&_span+span]:before:content-['·'] min-[1100px]:min-h-[95px] min-[1100px]:gap-3 min-[1100px]:text-[10px] max-[680px]:min-h-8 max-[680px]:gap-[3px] max-[680px]:text-[10px] max-[680px]:[&_span+span]:before:mr-[3px]">
        <span>© 2025 Muhammad Suliman Meer. All rights reserved.</span>
        <span>Built with Next.js + Tailwind CSS</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className={ui.main}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Process />
        <Location />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
