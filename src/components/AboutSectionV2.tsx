import Image from "next/image"
import clsx from "clsx"
import profilePhoto from "@/../public/images/profile.webp"
import { GitHubContributionGraph } from "./GitHubCalendar"
import { LeetCodeStats } from "./LeetCodeStats"

const POINTS = [
  {
    lead: "I solve problems fast, both in code and logic.",
    body: "I’ve solved 400+ algorithmic challenges on LeetCode, sharpening my data structures and system design skills to write cleaner, more efficient code.",
  },
  {
    lead: "My workflow is speed with clarity.",
    body: "I ship MVPs in weeks and refine them in days, using server-first React, TypeScript, CI/CD, and lean iteration. No unnecessary complexity.",
  },
]

export const AboutSectionV2 = ({ className = "" }: { className?: string }) => {
  return (
    <section id="about" className={clsx("wrap section", className)}>
      <h2 className="sr-only">About</h2>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="relative aspect-[4/5] w-3/5 overflow-hidden rounded-lg md:col-span-4 md:w-full">
          <Image src={profilePhoto} alt="Imtiyaz A. Khan" fill sizes="(max-width: 768px) 60vw, 33vw" className="object-cover grayscale" />
        </div>

        <div className="flex flex-col justify-between gap-14 md:col-span-7 md:col-start-6">
          <p className="text-3xl leading-[1.12] font-medium tracking-[-0.035em] md:text-5xl">
            I’m a full-stack engineer who loves turning ideas into working products.{" "}
            <span className="text-[var(--text-muted)]">
              I’ve built everything from payment systems and blogs to a full movie ticket booking platform, all designed for real users, not just demos.
            </span>
          </p>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
            {POINTS.map(({ lead, body }) => (
              <div key={lead}>
                <h3 className="text-lg leading-snug font-medium">{lead}</h3>
                <p className="mt-2 text-base leading-normal text-[var(--text-secondary)]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-20 md:mt-40 md:gap-28">
        <GitHubContributionGraph username="ali-imtiyazkhan" />
        <LeetCodeStats />
      </div>
    </section>
  )
}
