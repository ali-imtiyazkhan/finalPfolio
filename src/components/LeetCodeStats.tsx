const LEETCODE_STATS = {
  total: 559,
  contestRating: 1473,
  topPercentage: 58.27,
  maxStreak: 45,
}

const DIFFICULTIES = [
  { label: "Easy", solved: 200, total: 935, color: "var(--ramp-2)" },
  { label: "Medium", solved: 295, total: 2036, color: "var(--ramp-3)" },
  { label: "Hard", solved: 74, total: 921, color: "var(--ramp-4)" },
]

const FACTS = [
  { label: "Contest rating", value: LEETCODE_STATS.contestRating.toLocaleString("en-US") },
  { label: "Contest standing", value: `Top ${LEETCODE_STATS.topPercentage}%` },
  { label: "Longest streak", value: `${LEETCODE_STATS.maxStreak} days` },
]

export const LeetCodeStats = () => {
  return (
    <div>
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{LEETCODE_STATS.total} LeetCode problems solved</h3>
        <a href="https://leetcode.com/u/imtiyaz00/" target="_blank" rel="noopener noreferrer" className="text-link shrink-0">
          Profile <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Each segment is as wide as its share of solved problems */}
      <div className="flex gap-1">
        {DIFFICULTIES.map(({ label, solved, total, color }) => (
          <div key={label} style={{ flexGrow: solved, flexBasis: 0 }} className="min-w-20">
            <div className="h-14 rounded-xs md:h-20" style={{ background: color }} />
            <p className="mt-3 text-base">{label}</p>
            <p className="text-sm text-[var(--text-muted)] tabular-nums">
              {solved} of {total.toLocaleString("en-US")}
            </p>
          </div>
        ))}
      </div>

      <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-6">
        {FACTS.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-[var(--text-muted)]">{label}</dt>
            <dd className="mt-1 text-2xl font-medium tracking-[-0.03em] tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
