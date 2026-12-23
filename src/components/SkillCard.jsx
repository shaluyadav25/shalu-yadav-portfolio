import { motion } from 'framer-motion'
import { Code2, Database, Server, Wrench } from 'lucide-react'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { cn } from '@/lib/utils'

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
}

export function SkillCard({ category, index = 0 }) {
  const Icon = CATEGORY_ICONS[category.id] || Code2

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={cn('h-full', category.span)}
    >
      <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                {category.label}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                {category.headline}
              </h3>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent-text">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {category.items.map((skill) => (
            <li
              key={skill.name}
              className="group/item flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
            >
              <span className="text-sm font-medium text-foreground whitespace-nowrap">{skill.name}</span>
              <span className="truncate font-mono text-[11px] text-muted-foreground text-right">
                {skill.role}
              </span>
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </motion.div>
  )
}
