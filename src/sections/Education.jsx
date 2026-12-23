import { motion } from 'framer-motion'
import { Award, GraduationCap, MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { PROFILE } from '@/data/profile'

export function Education() {
  const { education } = PROFILE

  return (
    <section id="education" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Formal foundation in Computer Science, software engineering principles, and problem solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <SpotlightCard className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent-soft text-accent-text sm:h-14 sm:w-14">
                  <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                    {education.branch}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {education.degree}
                  </h3>
                  <p className="text-base font-medium text-foreground/85">
                    {education.institute}
                  </p>
                  <p className="inline-flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{education.location}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:min-w-[340px]">
                {education.academics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-border bg-background/70 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {metric.label}
                      </span>
                      <Award className="h-4 w-4 text-accent-text" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display text-3xl font-extrabold tracking-tight tabular-nums text-foreground">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
