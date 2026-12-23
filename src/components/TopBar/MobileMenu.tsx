"use client"
import { useRef } from "react"
import { Link } from "@/lib/Link"

interface MobileMenuProps {
  navItems: { name: string; href: string }[]
  resume: string
}

/** Full-screen menu on a native <dialog>: focus trap, Escape and inert background come for free. */
export const MobileMenu: React.FC<MobileMenuProps> = ({ navItems, resume }) => {
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => ref.current?.close()
  const itemClass = "block py-3 text-5xl font-medium tracking-[-0.045em]"

  return (
    <div className="md:hidden">
      <button type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className="ml-2 h-11 pl-2">
        Menu
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[var(--bg)] text-[var(--text-primary)] backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col px-5 pb-10">
          <div className="flex h-16 shrink-0 items-center justify-end">
            <button type="button" onClick={close} className="h-11 pl-2">
              Close
            </button>
          </div>
          <ul className="mt-auto">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} onClick={close} className={itemClass}>
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={resume} target="_blank" rel="noopener noreferrer" onClick={close} className={itemClass}>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </dialog>
    </div>
  )
}
