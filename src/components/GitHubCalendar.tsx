"use client"

import dynamic from "next/dynamic"
import { useIsMobile } from "@/hooks/useMediaQuery"
import { SITE_NAP } from "@/config/siteConfig"

// The library renders differently on the server, which breaks hydration, so it is browser-only
const GitHubCalendar = dynamic(() => import("react-github-calendar").then((m) => m.GitHubCalendar), { ssr: false })

// CSS variables, so the graph follows the theme without any JS
const RAMP = ["var(--ramp-0)", "var(--ramp-1)", "var(--ramp-2)", "var(--ramp-3)", "var(--ramp-4)"]

export const GitHubContributionGraph = ({ username }: { username: string }) => {
  const isMobile = useIsMobile()

  return (
    <div>
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">A year on GitHub</h3>
        <a href={SITE_NAP.profiles.github} target="_blank" rel="noopener noreferrer" className="text-link shrink-0">
          Profile <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="min-h-40 md:min-h-60 text-[var(--text-muted)]">
        <GitHubCalendar
          username={username}
          blockSize={isMobile ? 11 : 20}
          blockMargin={isMobile ? 3 : 5}
          blockRadius={2}
          fontSize={14}
          theme={{ light: RAMP, dark: RAMP }}
        />
      </div>
    </div>
  )
}
