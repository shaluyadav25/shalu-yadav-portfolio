import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { SpotlightCard } from './spotlight-card'

/**
 * 21st.dev-inspired responsive Bento Grid layout.
 */
export function BentoGrid({ className, children }) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5',
        className
      )}
    >
      {children}
    </div>
  )
}

export function BentoItem({
  className,
  children,
  delay = 0,
  spotlightColor,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn('h-full min-w-0', className)}
    >
      <SpotlightCard
        spotlightColor={spotlightColor}
        className="h-full p-6 sm:p-7"
      >
        {children}
      </SpotlightCard>
    </motion.div>
  )
}
