import React from "react"
import { ProjectsGrid } from "@/components/ProjectGrid"
import { Link } from "@/lib/Link"
import { SITE_SLUGS } from "@/config/siteConfig"

export const ProjectsSection: React.FC = () => {
  return (
    <section className="wrap section">
      <h2 className="section-title">Selected work</h2>
      <ProjectsGrid className="mt-12 md:mt-20" />
      <Link href={SITE_SLUGS.projects} className="btn-line mt-16 md:mt-24">
        View all projects
      </Link>
    </section>
  )
}
