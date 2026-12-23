import { Link } from "@/lib/Link"
import { MobileMenu } from "./MobileMenu"
import { SITE_SLUGS } from "@/config/siteConfig"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

const RESUME = "/Imtiyaz_Khan_Resume.pdf"

const navItems = [
  { name: "Projects", href: SITE_SLUGS.projects },
  { name: "About", href: SITE_SLUGS.about },
  { name: "Contact", href: SITE_SLUGS.contact },
]

export const TopBarV2: React.FC = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-20 bg-[var(--nav-bg)]">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between text-base">
        <Link href="/" className="font-medium">
          Imtiyaz
        </Link>

        <div className="flex items-center gap-2 md:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="text-link py-2">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={RESUME} target="_blank" rel="noopener noreferrer" className="text-link py-2">
                Resume
              </a>
            </li>
          </ul>
          <ThemeToggle className="-mr-2.5" />
          <MobileMenu navItems={navItems} resume={RESUME} />
        </div>
      </nav>
    </header>
  )
}
