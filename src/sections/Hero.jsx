import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  Code2,
  Database,
  Download,
  Mail,
  Server,
  Sparkles,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import profilePhoto from '@/assets/profile.jpg'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PROFILE } from '@/data/profile'

const FLOATING_STACK = [
  { label: 'React.js', icon: Code2, position: '-left-3 top-8 sm:-left-6' },
  { label: 'Node.js & Express', icon: Server, position: '-right-3 top-1/3 sm:-right-6' },
  { label: 'MongoDB', icon: Database, position: 'left-4 -bottom-4 sm:-left-4' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/60 bg-background pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Subtle architectural dot backdrop + ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <div className="min-w-0 space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="default" className="gap-2 py-1.5 pl-2.5 pr-3.5 text-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
            </Badge>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-xl font-semibold tracking-tight text-muted-foreground sm:text-2xl"
            >
              Hi, I&apos;m <span className="text-foreground">{PROFILE.name}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl xl:text-[4.1rem]"
            >
              Building{' '}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                Modern Web
              </span>{' '}
              Experiences.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <Button asChild size="lg">
              <a href="#projects">
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href={PROFILE.resumeUrl} download="Shalu-Yadav-Resume.pdf">
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </Button>
          </motion.div>

          {/* Social Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <GithubIcon className="h-4 w-4 text-foreground" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <LinkedinIcon className="h-4 w-4 text-foreground" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Mail className="h-4 w-4 text-foreground" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Profile Showcase & Architectural Code Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full min-w-0 max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div className="relative rounded-3xl border border-border bg-surface/90 p-3 shadow-2xl backdrop-blur-xl">
            {/* Subtle ambient corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 -z-10 rounded-[26px] bg-gradient-to-tr from-violet-500/20 via-transparent to-sky-500/20 blur-xl"
            />

            {/* Profile Photo Frame (replace src/assets/profile.jpg anytime) */}
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-border bg-surface-elevated">
              <img
                src={profilePhoto}
                alt="Shalu Yadav — Full Stack Developer"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

              {/* Decorative code-inspired developer status bar */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium text-zinc-100">
                      MERN Stack Developer
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">
                    Lucknow, IN
                  </span>
                </div>
              </div>
            </div>

            {/* Compact Code Snippet Footer inside visual card */}
            <div className="mt-3 rounded-xl border border-border bg-background/80 p-3.5 font-mono text-xs leading-relaxed">
              <div className="flex items-center justify-between border-b border-border/70 pb-2 text-[11px] text-muted-foreground">
                <span>developer.config.js</span>
                <span className="text-emerald-500">● ready</span>
              </div>
              <pre className="mt-2.5 overflow-x-auto whitespace-pre-wrap break-words text-[11px] sm:text-[11.5px] text-muted-foreground">
                <code>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-foreground">engineer</span> = {'{\n'}
                  {'  '}role:{' '}
                  <span className="text-sky-400">&quot;Full Stack / MERN&quot;</span>,{'\n'}
                  {'  '}focus:{' '}
                  <span className="text-sky-400">&quot;Clean UI &amp; REST APIs&quot;</span>
                  {'\n}'}
                </code>
              </pre>
            </div>
          </div>

          {/* Floating Tech Badges */}
          {FLOATING_STACK.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
                className={`hidden sm:flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3.5 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md absolute ${item.position}`}
              >
                <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{item.label}</span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
