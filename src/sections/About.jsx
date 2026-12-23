import {
  Briefcase,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  UserCheck,
} from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { BentoGrid, BentoItem } from '@/components/ui/bento-grid'
import { Badge } from '@/components/ui/badge'
import { PROFILE } from '@/data/profile'

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="About Me"
            title="A little about my journey."
            subtitle="Grounded in Computer Science fundamentals and shaped by hands-on web development experience across both frontend interfaces and MERN backend workflows."
          />
        </div>

        <BentoGrid className="mt-12">
          {/* Card 1: Developer Profile */}
          <BentoItem className="md:col-span-4" delay={0.04}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                  <UserCheck className="h-4 w-4" />
                  <span>Developer Profile</span>
                </span>
                <Badge variant="secondary">Full Stack / MERN</Badge>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  Building practical web apps end-to-end.
                </h3>
                <p className="max-w-[65ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {PROFILE.summary}
                </p>
                <p className="max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  Beyond responsive React.js interfaces, I work with Node.js, Express.js, and MongoDB to design structured REST APIs, JWT authentication, and Role-Based Access Control (RBAC).
                </p>
              </div>
            </div>
          </BentoItem>

          {/* Card 2: Education */}
          <BentoItem className="md:col-span-2" delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-foreground">
                  B.Tech in CSE
                </h3>
                <p className="text-sm text-muted-foreground">
                  {PROFILE.education.institute}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {PROFILE.education.academics.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-background/60 p-3"
                  >
                    <p className="font-display text-lg font-bold tabular-nums text-foreground">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </BentoItem>

          {/* Card 3: Internship Experience */}
          <BentoItem className="md:col-span-2" delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                <Briefcase className="h-4 w-4" />
                <span>Internship Experience</span>
              </span>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Website Developer Intern
                </h3>
                <p className="text-sm font-medium text-foreground/85">
                  Coding Cave Development &middot; 6 Months
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Built responsive web interfaces and user-friendly layouts using HTML, CSS, JavaScript, and React.js.
                </p>
              </div>
            </div>
          </BentoItem>

          {/* Card 4: Tech Stack */}
          <BentoItem className="md:col-span-2" delay={0.16}>
            <div className="flex h-full flex-col justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                <Layers className="h-4 w-4" />
                <span>Tech Stack</span>
              </span>
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Core MERN &amp; UI Toolkit
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.primarySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-background/70 px-2.5 py-1 font-mono text-xs text-foreground/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BentoItem>

          {/* Card 5: Location */}
          <BentoItem className="md:col-span-2" delay={0.2}>
            <div className="flex h-full flex-col justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                <MapPin className="h-4 w-4" />
                <span>Location</span>
              </span>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Lucknow, India
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Based in {PROFILE.location}. Open to on-site, hybrid, and remote engineering teams.
                </p>
              </div>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>IST (UTC+05:30)</span>
              </div>
            </div>
          </BentoItem>

          {/* Card 6: Career Focus */}
          <BentoItem className="md:col-span-6" delay={0.24}>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text">
                  <Compass className="h-4 w-4" />
                  <span>Career Focus</span>
                </span>
                <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  Seeking Full Stack, MERN Stack &amp; Frontend Developer Roles
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Focused on shipping maintainable React interfaces, dependable Express/MongoDB APIs, and secure authentication flows while continuously sharpening problem-solving skills.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:justify-end">
                {PROFILE.additionalSkills.map((concept) => (
                  <Badge key={concept} variant="secondary" className="px-3 py-1.5">
                    {concept}
                  </Badge>
                ))}
              </div>
            </div>
          </BentoItem>
        </BentoGrid>
      </div>
    </section>
  )
}
