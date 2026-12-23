import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SpotlightCard } from '@/components/ui/spotlight-card'

export function ProjectCard({ project, index = 0, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <SpotlightCard className="flex h-full flex-col justify-between overflow-hidden">
        <div>
          {/* Browser-framed screenshot preview */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect ${project.title} case study`}
            className="group/preview relative block w-full overflow-hidden border-b border-border bg-surface-elevated text-left cursor-pointer"
          >
            <div className="flex items-center justify-between border-b border-border/80 bg-background/70 px-3.5 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-zinc-500/40" />
                <span className="h-2 w-2 rounded-full bg-zinc-500/40" />
                <span className="h-2 w-2 rounded-full bg-zinc-500/40" />
              </div>
              <span className="truncate font-mono text-[11px] text-muted-foreground">
                {project.liveUrl ? project.liveUrl.replace('https://', '') : project.slug}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  <Layers className="h-8 w-8" />
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100" />
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-medium text-foreground opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/preview:opacity-100">
                <span>View Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>

          {/* Body */}
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="default">{project.category}</Badge>
              {project.featured && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Featured
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="text-left transition-colors hover:text-accent cursor-pointer"
                >
                  {project.title}
                </button>
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border/80 bg-background/40 px-6 py-4">
          {project.liveUrl && (
            <Button asChild size="sm" className="flex-1 min-w-[120px]">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline" size="sm" className="flex-1 min-w-[120px]">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub Repo</span>
              </a>
            </Button>
          )}
        </div>
      </SpotlightCard>
    </motion.article>
  )
}
