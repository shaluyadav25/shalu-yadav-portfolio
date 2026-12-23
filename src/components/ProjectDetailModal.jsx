import { ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { Link } from 'react-router-dom'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function ProjectDetailModal({ project, open, onOpenChange }) {
  if (!project) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge>{project.category}</Badge>
          </div>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.summary}</DialogDescription>
        </DialogHeader>

        {project.image && (
          <div className="overflow-hidden rounded-xl border border-border bg-background">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        )}

        <div className="space-y-5">
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Architecture &amp; Approach
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {project.architectureNotes}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Key Implementation Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <Button asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    <GithubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                </Button>
              )}
            </div>

            <Button asChild variant="ghost" size="sm">
              <Link to={`/projects/${project.slug}`} onClick={() => onOpenChange(false)}>
                <span>Full Case Study Page</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
