import { SITE_NAP, SITE_SLUGS } from "@/config/siteConfig"

const NAME = ["Imtiyaz", "A.", "Khan"]

export const HeroV2 = () => {
  return (
    <section className="wrap">
      <div className="@container flex min-h-svh flex-col pt-24 pb-8 md:pt-32 md:pb-10">
        <div className="grid flex-1 grid-cols-1 content-start gap-12 md:grid-cols-2 md:content-center md:items-center">
          <div className="flex max-w-md flex-col items-start gap-7">
            <p className="text-2xl leading-[1.2] tracking-[-0.025em] text-[var(--text-muted)] md:text-3xl">
              <strong className="font-medium text-[var(--text-primary)]">Backend-focused full-stack developer.</strong> Specializing in Next.js, Go, Rust, Redis,
              and Kafka.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="btn-solid">
                Get in touch
              </a>
              <a href={SITE_NAP.profiles.github} target="_blank" rel="noopener noreferrer" className="btn-line">
                GitHub
              </a>
            </div>
          </div>

          {/* The project cards measure this box and fan out over it, then fly to the grid on scroll */}
          <a
            href={`${SITE_SLUGS.home}#projects-grid`}
            data-stack-target-id
            aria-label="Scroll to selected projects"
            className="block aspect-[16/10] w-[62%] justify-self-center motion-reduce:hidden md:w-[66%]"
          />
        </div>

        <h1 className="hero-name mt-12 font-medium text-[var(--text-primary)]" aria-label={NAME.join(" ")}>
          {NAME.map((word, i) => (
            <span key={word} aria-hidden="true">
              <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                <span>{word}</span>
              </span>{" "}
              {i === 0 && <br className="md:hidden" />}
            </span>
          ))}
        </h1>
      </div>
    </section>
  )
}
