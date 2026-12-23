import { useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectDetailModal } from '@/components/ProjectDetailModal'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/form-primitives'
import { PROJECTS } from '@/data/projects'

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend & UI' },
]

export function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true
    if (filter === 'fullstack') {
      return project.techStack.some((t) =>
        ['Node.js', 'Express.js', 'MongoDB', 'RTK Query'].includes(t)
      )
    }
    return !project.techStack.includes('Node.js')
  })

  return (
    <section id="projects" className="border-t border-border/60 bg-surface/25 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Some things I've built — combining responsive React interfaces, structured state management, and full-stack MERN CRUD workflows."
          />

          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList aria-label="Filter projects">
              {FILTER_TABS.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      />
    </section>
  )
}
