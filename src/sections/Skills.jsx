import { SectionHeading } from '@/components/SectionHeading'
import { SkillCard } from '@/components/SkillCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/form-primitives'
import { SKILL_CATEGORIES } from '@/data/skills'

export function Skills() {
  return (
    <section id="skills" className="border-t border-border/60 bg-surface/25 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="all" className="space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Capabilities"
              title="My Technical Arsenal"
              subtitle="Technologies I use across frontend engineering, RESTful backend development, database modeling, and daily developer tooling."
            />

            <TabsList aria-label="Filter skills by category">
              <TabsTrigger value="all">All Stack</TabsTrigger>
              {SKILL_CATEGORIES.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id}>
                  {cat.id === 'backend' ? 'Backend' : cat.id === 'tools' ? 'Tools' : cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
              {SKILL_CATEGORIES.map((category, idx) => (
                <SkillCard key={category.id} category={category} index={idx} />
              ))}
            </div>
          </TabsContent>

          {SKILL_CATEGORIES.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
                <SkillCard
                  category={{ ...category, span: 'md:col-span-6' }}
                  index={0}
                />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
