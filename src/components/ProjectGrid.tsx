"use client"

import { AnimatedCard } from "@/components/ProjectCard/AnimatedCard"
import codesyncPreview from "@/../public/images/codesync-preview.webp"
import skillScribePreview from "@/../public/images/skillscribe.webp"
import flowsilkPreview from "@/../public/images/flowsilk.webp"
import emailbotPreview from "@/../public/images/emailbot-preview.webp"
import clsx from "clsx"
import { useOffset } from "@/hooks/useOffset"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { useEffect } from "react"
import { useScroll, useSpring, useTransform } from "motion/react"
import { useUI } from "@react-zero-ui/core"
import { externalLinks, SITE_SLUGS } from "@/config/siteConfig"

// `fan` places each card in the hero hand: -1.5 is far left, 1.5 is far right
const CARDS = [
  { id: "codesync", title: "CodeSync", type: "Real-time collaborative code editor", src: codesyncPreview, href: SITE_SLUGS.projectLinks.codesync, fan: -1.5 },
  { id: "emailbot", title: "Emailbot", type: "Important emails, forwarded to WhatsApp", src: emailbotPreview, href: SITE_SLUGS.projectLinks.emailbot, fan: -0.5 },
  { id: "skillScribe", title: "SkillScribe", type: "AI interview practice", src: skillScribePreview, href: externalLinks.skillScreab, fan: 0.5 },
  { id: "flowsilk", title: "FlowSilk", type: "Skill-based task distribution", src: flowsilkPreview, href: externalLinks.flowsilk, fan: 1.5 },
]
const IDS = CARDS.map((card) => card.id)
const REVEAL_AT = 0.85

export function ProjectsGrid({ className }: { className?: string }) {
  const offsets = useOffset(IDS)
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const [, setReveal] = useUI<"true" | "false">("reveal", "false")

  // 0 = fanned out in the hero, 1 = settled in the grid
  const { scrollY } = useScroll()
  const target = useTransform(scrollY, (y) => {
    if (reduceMotion) return 1
    if (y <= 0) return 0 // also the server path, where window does not exist
    return Math.min(1, y / (window.innerHeight * 0.7))
  })
  const progress = useSpring(target, { stiffness: 180, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const update = (value: number) => setReveal(reduceMotion || value >= REVEAL_AT ? "true" : "false")
    update(progress.get())
    return progress.on("change", update)
  }, [progress, reduceMotion, setReveal])

  return (
    <div id="projects-grid" className={clsx("relative z-4 grid scroll-mt-28 grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20", className)}>
      {CARDS.map(({ id, title, type, src, href, fan }) => {
        const base = offsets[id]
        const offset =
          base && !reduceMotion
            ? { x: base.x + fan * base.width * 0.17, y: base.y + Math.abs(fan) * base.width * 0.035, rot: fan * 6, s: base.s }
            : { x: 0, y: 0, rot: 0, s: 1 }
        return <AnimatedCard key={id} gridId={id} title={title} type={type} src={src} href={href} offset={offset} progress={progress} />
      })}
    </div>
  )
}
