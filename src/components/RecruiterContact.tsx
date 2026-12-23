import { SITE_NAP } from "@/config/siteConfig"
import { CopyEmail } from "./CopyEmail"

export const RecruiterContact: React.FC = () => {
  return (
    <section id="contact" className="wrap pt-24 pb-28 md:pt-40 md:pb-48">
      <div className="@container">
        <h2 className="max-w-3xl text-3xl leading-[1.12] font-medium tracking-[-0.035em] md:text-5xl">
          Building something amazing? Let&apos;s chat.{" "}
          <span className="text-[var(--text-muted)]">I&apos;m looking for teams that value product quality, performance, and thoughtful UX.</span>
        </h2>

        <a
          href={`mailto:${SITE_NAP.email}`}
          className="mt-16 block w-fit text-[9.2cqw] leading-tight font-medium tracking-[-0.05em] whitespace-nowrap underline decoration-[var(--border-hover)] decoration-[0.04em] underline-offset-[0.14em] transition-colors duration-300 hover:decoration-[var(--text-primary)] md:mt-28"
        >
          {SITE_NAP.email}
        </a>

        <div className="mt-10 flex flex-wrap gap-3 md:mt-14">
          <CopyEmail email={SITE_NAP.email} />
          <a href="/Imtiyaz_Khan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-line">
            Resume
          </a>
          <a href={SITE_NAP.profiles.linkedIn} target="_blank" rel="noopener noreferrer" className="btn-line">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
