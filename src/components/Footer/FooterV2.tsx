import { Link } from "@/lib/Link"
import { SITE_NAP, SITE_SLUGS } from "@/config/siteConfig"
import { PixelPet } from "./PixelPet"

export const socialLinks = [
  { href: SITE_NAP.profiles.linkedIn, icon: "linkedin", label: "LinkedIn" },
  { href: SITE_NAP.profiles.github, icon: "github", label: "GitHub" },
  { href: SITE_NAP.profiles.x, icon: "x", label: "X" },
]

const pages = [
  { href: SITE_SLUGS.home, label: "Home" },
  { href: SITE_SLUGS.projects, label: "Projects" },
  { href: SITE_SLUGS.about, label: "About" },
]

export const FooterV2: React.FC = () => {
  return (
    <footer className="wrap pb-10">
      {/* The pet naps on the footer line and wakes into colour on hover */}
      <PixelPet className="ml-auto w-fit grayscale transition-[filter] duration-500 hover:grayscale-0" />
      <div className="flex flex-col gap-8 border-t border-[var(--border)] pt-8 text-base md:flex-row md:justify-between">
        <p className="text-[var(--text-muted)]">
          © {new Date().getFullYear()} Imtiyaz Khan. Based in Rajasthan, India.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {pages.map(({ href, label }) => (
            <li key={label}>
              <Link href={href} className="text-link">
                {label}
              </Link>
            </li>
          ))}
          {socialLinks.map(({ href, label }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
