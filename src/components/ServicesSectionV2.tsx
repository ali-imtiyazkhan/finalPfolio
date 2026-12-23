import clsx from "clsx"

const GROUPS = [
  {
    title: "What I do",
    items: ["Full-stack development", "React development", "Performance optimization", "UI/UX design", "Code reviews", "Competitive programming"],
  },
  { title: "Languages and frameworks", items: ["Next.js", "React", "TypeScript", "JavaScript", "Python", "Go", "Rust", "C++", "Java"] },
  { title: "Backend and data", items: ["Express", "PostgreSQL", "MongoDB", "Redis", "Kafka", "Prisma", "Hono", "Cloudflare"] },
  { title: "AI", items: ["OpenAI", "LangChain", "Generative AI", "Prompt engineering"] },
  { title: "DevOps and tools", items: ["Docker", "CI/CD", "GitHub", "Open source", "Postman", "Figma", "Framer Motion"] },
]

export const ServicesSectionV2: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <section id="technologies" className={clsx("wrap section", className)}>
      <h2 className="section-title">Toolkit</h2>
      <dl className="mt-12 md:mt-20">
        {GROUPS.map(({ title, items }) => (
          <div key={title} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <dt className="text-base text-[var(--text-muted)] md:col-span-4 md:pt-1.5">{title}</dt>
            <dd className="md:col-span-8">
              {/* Hovering one name dims the rest of its row */}
              <ul className="group/row flex flex-wrap gap-x-6 gap-y-1 text-2xl leading-snug font-medium tracking-[-0.03em] md:gap-x-8 md:text-4xl">
                {items.map((item) => (
                  <li key={item} className="transition-colors duration-200 group-hover/row:text-[var(--text-muted)] hover:text-[var(--text-primary)]!">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
