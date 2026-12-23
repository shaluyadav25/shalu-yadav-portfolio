import { useEffect } from 'react'
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROJECTS } from '@/data/projects'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  if (!project) {
    return (
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
        <div className="space-y-4">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Project not found
          </h1>
          <p className="text-muted-foreground">
            The requested project case study does not exist.
          </p>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="space-y-8">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link to="/#projects">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </Button>

        <div className="space-y-4">
          <Badge>{project.category}</Badge>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <Button asChild size="lg">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button asChild variant="outline" size="lg">
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              </Button>
            )}
          </div>
        </div>

        {project.image && (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <SpotlightCard className="p-6 sm:p-8 md:col-span-8">
            <h2 className="font-display text-xl font-bold text-foreground">
              Architecture &amp; Engineering Notes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.architectureNotes}
            </p>

            <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Key Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-8 md:col-span-4">
            <h2 className="font-display text-lg font-bold text-foreground">
              Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono">
                  {tech}
                </Badge>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </main>
  )
}
