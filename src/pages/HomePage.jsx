import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { GithubSection } from '@/sections/Github'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

export function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <GithubSection />
      <Contact />
    </main>
  )
}
