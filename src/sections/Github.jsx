import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code, ExternalLink, GitBranch } from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROFILE } from '@/data/profile'
import { PROJECTS } from '@/data/projects'

const FALLBACK_REPOS = PROJECTS.filter((p) => p.githubUrl).map((p) => ({
  name: p.githubUrl.split('/').pop(),
  html_url: p.githubUrl,
  homepage: p.liveUrl,
  language: p.techStack[0] || 'JavaScript',
  description: p.summary,
}))

const HEATMAP_LEVEL_CLASSES = [
  'bg-surface-elevated border-border/60',
  'bg-violet-500/25 border-violet-500/30',
  'bg-violet-500/50 border-violet-500/50',
  'bg-violet-500/75 border-violet-400/60',
  'bg-violet-500 border-violet-400',
]

export function GithubSection() {
  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [contributions, setContributions] = useState(null)
  const [totalLastYear, setTotalLastYear] = useState(null)
  const [liveSynced, setLiveSynced] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadGithubData() {
      try {
        const [repoRes, contribRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
            { signal: controller.signal }
          ),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`,
            { signal: controller.signal }
          ),
        ])

        if (repoRes.ok) {
          const allRepos = await repoRes.json()
          if (Array.isArray(allRepos) && allRepos.length > 0) {
            const preferredNames = new Set(
              FALLBACK_REPOS.map((r) => r.name.toLowerCase())
            )
            const curated = allRepos.filter((r) =>
              preferredNames.has(r.name.toLowerCase())
            )
            const picked =
              curated.length >= 4
                ? curated.slice(0, 6)
                : allRepos.filter((r) => !r.fork).slice(0, 6)
            setRepos(picked)
            setLiveSynced(true)
          }
        }

        if (contribRes.ok) {
          const contribJson = await contribRes.json()
          if (Array.isArray(contribJson?.contributions)) {
            setContributions(contribJson.contributions)
            if (typeof contribJson?.total?.lastYear === 'number') {
              setTotalLastYear(contribJson.total.lastYear)
            }
          }
        }
      } catch {
        // Keep verified fallback list without fabricating metrics.
      }
    }

    loadGithubData()
    return () => controller.abort()
  }, [])

  const weeks = useMemo(() => {
    if (!contributions || contributions.length === 0) return []
    const grouped = []
    for (let i = 0; i < contributions.length; i += 7) {
      grouped.push(contributions.slice(i, i + 7))
    }
    return grouped.slice(-52)
  }, [contributions])

  return (
    <section id="github" className="border-t border-border/60 bg-surface/25 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Open Source & Code"
            title="Explore My GitHub"
            subtitle="Public repositories, frontend builds, and MERN CRUD implementations hosted on GitHub."
          />

          <Button asChild variant="outline" size="lg">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              <GithubIcon className="h-4 w-4" />
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Live GitHub Contribution Graph (rendered only when live API returns verified data) */}
        {weeks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10"
          >
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <GitBranch className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-foreground">
                    GitHub Contribution Activity (Last 12 Months)
                  </h3>
                </div>
                {totalLastYear !== null && (
                  <Badge variant="secondary" className="font-mono tabular-nums">
                    {totalLastYear} contributions
                  </Badge>
                )}
              </div>

              <div className="mt-4 max-w-full overflow-x-auto pb-2">
                <div
                  className="inline-flex gap-[3px]"
                  role="img"
                  aria-label="GitHub 52-week contribution activity heatmap"
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day) => {
                        const level = Math.min(Math.max(day.level || 0, 0), 4)
                        return (
                          <span
                            key={day.date}
                            title={`${day.date}: ${day.count} contributions`}
                            className={`h-2.5 w-2.5 rounded-[2px] border ${HEATMAP_LEVEL_CLASSES[level]}`}
                          />
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Live data from GitHub profile @{PROFILE.githubUsername}</span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span>Less</span>
                  {HEATMAP_LEVEL_CLASSES.map((cls, i) => (
                    <span
                      key={i}
                      className={`inline-block h-2.5 w-2.5 rounded-[2px] border ${cls}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Repository Showcase Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-display text-base font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      <Code className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="break-all">{repo.name}</span>
                    </a>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${repo.name} repository on GitHub`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {repo.description ||
                      'Public repository on GitHub showcasing web development implementation.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    <span>{repo.language || 'JavaScript'}</span>
                  </span>

                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          {liveSynced
            ? 'Synced live with public GitHub repository metadata.'
            : 'Displaying verified public project repositories.'}
        </p>
      </div>
    </section>
  )
}
