"use client"

import React, { useState } from "react"
import Image, { StaticImageData } from "next/image"
import bespokePreview from "@/../public/images/bespoke-preview-v2.webp"
import automedicsPreview from "@/../public/images/automedics-preview-v2.webp"
import entitledPreview from "@/../public/images/entitled-preview-v2.webp"
import zeroPreview from "@/../public/images/react-zero-ui-preview.jpg"
import codesyncPreview from "@/../public/images/codesync-preview.webp"
import emailbotPreview from "@/../public/images/emailbot-preview.webp"
import flowsilkPreview from "@/../public/images/flowsilk.webp"
import bhartlensPreview from "@/../public/images/Bharatlens.webp"
import repoInfoPreview from "@/../public/images/repoinfo.webp"
import leetcodematePreview from "@/../public/images/leetcodemate-preview.webp"
import contestplatformPreview from "@/../public/images/contestPlatform.webp"
import filekeeperPreview from "@/../public/images/filekeeper-preview.webp"
import canavaxPreview from "@/../public/images/canavax-preview.webp"
import skillScribePreview from "@/../public/images/skillscribe.webp"
import jwdInterprisePreview from "@/../public/images/jwd-preew.webp"
import fairDealPreview from "@/../public/images/fairdeal.webp"
import { externalLinks, SITE_SLUGS } from "@/config/siteConfig"

export type StaticProject = {
  id: string
  title: string
  date: string
  description: string
  tags: string[]
  src: StaticImageData
  alt: string
  color: string
  type: string
  text: string
  href: string
  dataText: string
  ariaLabel: string
  isExternal: boolean
  freelance?: boolean
}

export const STATIC_PROJECTS: StaticProject[] = [
  {
    id: "codesync",
    title: "CodeSync",
    date: "Sep 2025",
    description: "A real-time collaborative code editor with instant room sharing, live cursor tracking, and multi-language syntax highlighting.",
    tags: ["Next.js", "TypeScript", "Socket.io", "Monaco Editor", "Tailwind CSS", "WebRTC", "Node.js", "Docker", "Excalidraw", "Express", "Redis", "PostgreSQL", "Prisma"],
    src: codesyncPreview,
    alt: "CodeSync - Preview",
    color: "#2ecc71",
    type: "Collaborative Code Editor",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.codesync,
    dataText: "Live link",
    ariaLabel: "View CodeSync Live",
    isExternal: true,
  },
  {
    id: "emailbot",
    title: "Emailbot",
    date: "Sep 2026",
    description: "An email bot that forwards your important emails to WhatsApp.",
    tags: ["Next.js", "TypeScript", "Kafka", "Tailwind CSS", "Redis", "PostgreSQL", "Gemini", "Prisma", "Docker"],
    src: emailbotPreview,
    alt: "Emailbot - Preview",
    color: "#2ecc71",
    type: "Emailbot",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.emailbot,
    dataText: "Live link",
    ariaLabel: "View Emailbot Live",
    isExternal: true,
  },
  {
    id: "movie booking",
    title: "Movies Booking Web",
    date: "Aug 2025",
    description: "A high-performance full-stack cinema ticket reservation and movie booking platform with real-time seat selection.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js"],
    src: zeroPreview,
    alt: "Movies Booking Web - Preview",
    color: "#3B06D1",
    type: "Movies Booking Web",
    text: "Live link",
    href: externalLinks.zeroCore,
    dataText: "Live link",
    ariaLabel: "View Movies Booking Web",
    isExternal: true,
  },
  {
    id: "contestplatform",
    title: "ContestPlatform",
    date: "Jul 2025",
    description: "Competitive programming and coding contest platform featuring automated test runners, leaderboards, and submission history.",
    tags: ["React", "TypeScript", "Node.js", "Docker", "PostgreSQL", "Express"],
    src: contestplatformPreview,
    alt: "ContestPlatform - Preview",
    color: "#3498db",
    type: "Coding Contest Platform",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.contestplatform,
    dataText: "Live link",
    ariaLabel: "View ContestPlatform Live",
    isExternal: true,
  },
  {
    id: "Bhartlens",
    title: "BhartLens",
    date: "Jul 2025",
    description: "BhartLens is a website that helps people find the best places to visit in India. It provides information about the best places to visit in India, as well as the best time to visit them.",
    tags: ["React", "TypeScript", "Node.js", "Docker", "PostgreSQL", "Express"],
    src: bhartlensPreview,
    alt: "BhartLens - Preview",
    color: "#3498db",
    type: "Tourism Platform",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.bharatlens,
    dataText: "Live link",
    ariaLabel: "View BhartLens Live",
    isExternal: true,
  },
  {
    id: "filekeeper",
    title: "FileKeeper",
    date: "Jun 2025",
    description: "A secure cloud file storage and digital asset management system with sharing controls and fast preview rendering.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "AWS S3", "Tailwind CSS"],
    src: filekeeperPreview,
    alt: "FileKeeper - Preview",
    color: "#9b59b6",
    type: "File Management System",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.filekeeper,
    dataText: "Live link",
    ariaLabel: "View FileKeeper Live",
    isExternal: true,
  },
  {
    id: "leetcodemate",
    title: "LeetCodeMate",
    date: "May 2025",
    description: "A developer tool and companion app designed to track LeetCode problem patterns, daily streaks, and contest performance.",
    tags: ["React", "TypeScript", "Tailwind CSS", "LeetCode API", "Vite"],
    src: leetcodematePreview,
    alt: "LeetCodeMate - Preview",
    color: "#f1c40f",
    type: "LeetCode Assistant",
    text: "See on GitHub",
    href: SITE_SLUGS.projectLinks.leetcodemate,
    dataText: "See On GitHub",
    ariaLabel: "See LeetCodeMate on GitHub",
    isExternal: false,
  },
  {
    id: "canavax",
    title: "Canavax",
    date: "Mar 2025",
    description: "An interactive HTML5 canvas digital whiteboard and drawing application with shapes, export tools, and undo/redo history.",
    tags: ["React", "TypeScript", "HTML5 Canvas", "Tailwind CSS"],
    src: canavaxPreview,
    alt: "Canavax - Preview",
    color: "#e67e22",
    type: "Canvas Drawing Tool",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.canavax,
    dataText: "Live link",
    ariaLabel: "View Canavax Live",
    isExternal: true,
  },
  {
    id: "shopping web",
    title: "Shopping Website",
    date: "Dec 2024",
    description: "A modern e-commerce storefront build optimized for fast conversions, responsive micro-animations, and seamless checkout.",
    tags: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS", "Framer Motion"],
    src: bespokePreview,
    alt: "E -Com Preview",
    color: "#024EFC",
    type: "E-Comm Website",
    text: "See On GitHub",
    href: SITE_SLUGS.projectLinks.bespoke,
    dataText: "See On GitHub",
    ariaLabel: "See Bespoke Website Build Case Study",
    isExternal: false,
  },
  {
    id: "automedics",
    title: "Chat App",
    date: "Oct 2024",
    description: "A simple chat application with real-time messaging and user authentication.",
    tags: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
    src: automedicsPreview,
    alt: "Chat App Preview",
    color: "#000000",
    type: "Chat App Preview",
    text: "See on GitHub",
    href: SITE_SLUGS.projectLinks.automedics,
    dataText: "See On GitHub",
    ariaLabel: "See Automedics Website Build Case Study",
    isExternal: false,
  },
  {
    id: "school-management",
    title: "School Management",
    date: "Jun 2024",
    description: "A school and institute management web portal for managing student records, attendance, grades, and faculty schedules.",
    tags: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    src: entitledPreview,
    alt: "School Management",
    color: "#DA961AA5",
    type: "School Management Web App",
    text: "Live link",
    href: externalLinks.entitled,
    dataText: "Live link",
    ariaLabel: "View Entitled Website",
    isExternal: true,
  },
  {
    id: "flowsilk",
    title: "FlowSilk",
    date: "Jun 2026",
    description: "A skill-based task distribution system that uses AI.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "GitHub", "Resume parser", "LLM"],
    src: flowsilkPreview,
    alt: "flow-silk",
    color: "#DA961AA5",
    type: "Skilled based tasked distribution system",
    text: "See on Github",
    href: externalLinks.flowsilk,
    dataText: "See on Github",
    ariaLabel: "View flow-silk",
    isExternal: false,
  },
  {
    id: "repoinfo",
    title: "Repo Info",
    date: "Jun 2026",
    description: "Chat with any Git repo to understand the project.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "GitHub", "Resume parser", "LLM"],
    src: repoInfoPreview,
    alt: "repoInfo",
    color: "#DA961AA5",
    type: "Skilled based tasked distribution system",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.repoInfo,
    dataText: "Live link",
    ariaLabel: "View repoInfo",
    isExternal: false,
  },
  {
    id: "skillScribe",
    title: "SkillScribe",
    date: "Jun 2026",
    description: "An AI interview practice platform.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "GitHub", "Resume parser", "LLM"],
    src: skillScribePreview,
    alt: "skillScribe",
    color: "#DA961AA5",
    type: "AI interview practice platform",
    text: "See on Github",
    href: externalLinks.skillScreab,
    dataText: "See on Github",
    ariaLabel: "View skillScribe",
    isExternal: false,
  },
  {
    id: "fair deal gurugram web",
    title: "Fair Deal Gurugram",
    date: "Jun 2025",
    description:
      "Freelance client build: a property listing site for Fair Deal Gurugram with filters and sorting.",
    tags: ["Freelance", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    src: fairDealPreview,
    alt: "fair deal gurugram web preview",
    color: "#22d3ee",
    type: "Freelance · Property Listing Web Site with filter and sort options",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.fairDeal,
    dataText: "Live link",
    ariaLabel: "View fair deal gurugram web Live",
    isExternal: false,
    freelance: true,
  },
  {
    id: "jwd-interprise",
    title: "JWD Interprise",
    date: "Jun 2026",
    description:
      "Freelance client build: a clothing catalog for JWD Interprise with collection browsing, filters, and sort. Designed for customers to find products fast, not a generic template.",
    tags: ["Freelance", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    src: jwdInterprisePreview,
    alt: "JWD Interprise clothing catalog preview",
    color: "#22d3ee",
    type: "Freelance · Clothing Catalog",
    text: "Live link",
    href: SITE_SLUGS.projectLinks.jwdInterprise,
    dataText: "Live link",
    ariaLabel: "View JWD Interprise Live",
    isExternal: true,
    freelance: true,
  },

]

const isRepo = (project: StaticProject) => project.href.includes("github.com")

const FILTERS: { label: string; match: (project: StaticProject) => boolean }[] = [
  { label: "All", match: () => true },
  { label: "Live", match: (p) => !isRepo(p) },
  { label: "On GitHub", match: isRepo },
  { label: "Freelance", match: (p) => !!p.freelance },
]

export const ProjectsStatic: React.FC = () => {
  const [active, setActive] = useState(0)
  const projects = STATIC_PROJECTS.filter(FILTERS[active].match)

  return (
    <section className="wrap pt-32 pb-24 md:pt-44 md:pb-40">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <h1 className="text-6xl leading-none font-medium tracking-[-0.05em] md:text-8xl">Projects</h1>
        <p className="max-w-md text-lg leading-snug text-[var(--text-secondary)]">
          Products, experiments, and real-world work I&apos;ve built for myself and for clients.
        </p>
      </div>

      <div role="group" aria-label="Filter projects" className="mt-14 flex flex-wrap gap-x-6 gap-y-1 border-b border-[var(--border)] md:mt-20">
        {FILTERS.map(({ label, match }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className="-mb-px flex h-12 items-center gap-1.5 border-b border-transparent text-base text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)] aria-pressed:border-[var(--text-primary)] aria-pressed:text-[var(--text-primary)]"
          >
            {label}
            <span className="text-sm text-[var(--text-muted)] tabular-nums">{STATIC_PROJECTS.filter(match).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-14 md:grid-cols-2 md:gap-y-24">
        {projects.map((project, i) => (
          <li key={project.id}>
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[var(--bg-card)]">
                <Image
                  src={project.src}
                  alt=""
                  fill
                  priority={i < 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{project.title}</h2>
                <span className="shrink-0 text-base text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                  {isRepo(project) ? "GitHub" : "Visit site"} <span aria-hidden="true">↗</span>
                </span>
              </div>
              <p className="mt-3 max-w-xl text-base leading-normal text-[var(--text-secondary)]">{project.description}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                {project.date} · {project.tags.join(", ")}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
