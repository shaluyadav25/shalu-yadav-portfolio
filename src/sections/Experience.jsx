import { motion } from 'framer-motion'
import { Briefcase, Clock } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROFILE } from '@/data/profile'

export function Experience() {
  return (
    <section id="experience" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Experience"
              title="Professional Experience"
              subtitle="Hands-on industry experience building responsive web interfaces and collaborating in modern frontend workflows."
            />
          </div>

          {/* Right Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-8 pl-8 before:absolute before:bottom-3 before:left-3 before:top-3 before:w-px before:bg-border">
              {PROFILE.experience.map((item) => (
                <motion.div
                  key={`${item.organization}-${item.role}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-accent/50 bg-background"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>

                  <SpotlightCard className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-medium text-accent-text">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.organization}</span>
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {item.role}
                        </h3>
                      </div>

                      <Badge variant="secondary" className="gap-1.5 font-mono">
                        <Clock className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                        <span>{item.duration}</span>
                      </Badge>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border/80 pt-5">
                      <span className="mr-1 font-mono text-xs text-muted-foreground">
                        Stack:
                      </span>
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-background/70 px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
