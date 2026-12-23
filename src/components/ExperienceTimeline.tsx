type TimelineItem = {
  year: string
  title: string
  subtitle: string
  description: string
}

const TIMELINE: TimelineItem[] = [
  {
    year: "Present",
    title: "Full-Stack Developer",
    subtitle: "Bespokible",
    description: "Currently working at Bespokible as a full-stack developer.",
  },
  {
    year: "Oct 2026 – Dec 2026",
    title: "AI Research & Development Intern",
    subtitle: "Yug3DAI Private Limited · remote internship",
    description:
      "Developed the Yug3DAI website and improved its structure and user experience. Integrated an automatic cost calculator that gives customers instant estimates, helped build customer-facing applications, and tested features before release.",
  },
  {
    year: "Jan 2026 – Present",
    title: "Freelance Full-Stack Engineer",
    subtitle: "Fair Deal Gurugram · property listing site with filters and sort",
    description:
      "Freelance work for Fair Deal Gurugram: a property listing site with filters and sort so shoppers can browse properties quickly. Owned the UI, listing UX, and shipping the build.",
  },
  {
    year: "2025 – Dec 2025",
    title: "Freelance Full-Stack Engineer",
    subtitle: "JWD Interprise clothing catalog · client delivery",
    description:
      "Freelance work for JWD Interprise: a clothing listing site with filters and sort so shoppers can browse collections quickly. Owned the UI, listing UX, and shipping the build.",
  },
  {
    year: "2025 – Present",
    title: "Building Full-Stack Products",
    subtitle: "CodeSync, ContestPlatform, FileKeeper & more",
    description:
      "Shipping production-grade apps with Next.js, TypeScript, WebRTC, and PostgreSQL. Building real-time collaborative tools and scalable platforms used by real users.",
  },
  {
    year: "2025",
    title: "550+ LeetCode Problems Solved",
    subtitle: "Contest Rating: 1,473 · Top 53%",
    description:
      "Consistently solving algorithmic challenges across arrays, trees, graphs, and dynamic programming. Competed in biweekly contests with a peak max streak of 37 days.",
  },
  {
    year: "2025",
    title: "Open Source Contributions",
    subtitle: "Kana Dojo, Harbor Satellite, Cal.com & more",
    description:
      "Contributing to real-world open-source projects: fixing bugs, adding features, and collaborating with global developer communities on GitHub.",
  },
  {
    year: "2024",
    title: "Deep Dive into Full-Stack Development",
    subtitle: "React, Next.js, Node.js, Express, MongoDB, PostgreSQL",
    description:
      "Mastered the MERN stack and beyond: learned server-side rendering, REST APIs, authentication, database design, and deployment pipelines with Docker and CI/CD.",
  },
  {
    year: "2024",
    title: "First Projects Shipped",
    subtitle: "Blog Platform, E-commerce, Movie Booking",
    description:
      "Built and deployed my first full-stack applications: a blog platform, an e-commerce site, and a movie ticket booking system with payment integration.",
  },
  {
    year: "2023",
    title: "Started Coding Journey",
    subtitle: "C++, Data Structures & Algorithms",
    description:
      "Began learning programming with C++ and competitive programming. Built a strong foundation in DSA that now powers my problem-solving approach in every project.",
  },
]

export const ExperienceTimeline = ({ className = "" }: { className?: string }) => {
  return (
    <section id="journey" className={`wrap section ${className}`}>
      <h2 className="section-title">Journey</h2>
      <ol className="mt-12 md:mt-20">
        {TIMELINE.map((item) => (
          <li key={item.title + item.year} className="grid gap-3 border-t border-[var(--border)] py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <p className="text-base text-[var(--text-muted)] tabular-nums md:col-span-3 md:pt-1">{item.year}</p>
            <div className="md:col-span-4">
              <h3 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance">{item.title}</h3>
              <p className="mt-2 text-base text-[var(--text-muted)]">{item.subtitle}</p>
            </div>
            <p className="max-w-prose text-base leading-normal text-[var(--text-secondary)] md:col-span-5 md:pt-1">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
