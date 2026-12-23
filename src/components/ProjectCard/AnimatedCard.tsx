"use client"
import { MotionValue } from "motion/react"
import Image, { StaticImageData } from "next/image"
import { useRef } from "react"
import { useCompositorSpring } from "@/hooks/useCompositorSpring"

export type HeroOffset = {
  x: number
  y: number
  rot: number
  s: number
}

export interface AnimatedCardProps {
  src: StaticImageData
  title: string
  type: string
  href: string
  offset: HeroOffset
  gridId: string
  progress: MotionValue<number>
}

export function AnimatedCard({ src, title, type, href, offset, gridId, progress }: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  useCompositorSpring(ref, progress, offset)

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group reveal-false:pointer-events-none block">
      {/* Measured by useOffset, so this box must never be transformed itself */}
      <div data-grid-id={gridId} className="aspect-[16/10]">
        <div
          ref={ref}
          className="relative h-full w-full overflow-hidden rounded-lg bg-[var(--bg-card)] opacity-0 ring-1 ring-white/10 will-change-transform"
        >
          <Image
            src={src}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="reveal-false:opacity-0 mt-5 flex items-baseline justify-between gap-4 transition-opacity duration-300">
        <div>
          <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{title}</h3>
          <p className="mt-1 text-base text-[var(--text-muted)]">{type}</p>
        </div>
        <span className="shrink-0 text-base text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
          {href.includes("github.com") ? "GitHub" : "Visit site"} <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  )
}
