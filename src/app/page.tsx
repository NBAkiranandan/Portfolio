import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Education } from '@/components/education'
import { ResumeSection } from '@/components/resume/ResumeSection'
import { Blog } from '@/components/blog'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { ScrollProgressBar } from '@/components/motion'

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#060807]">
      <ScrollProgressBar />
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <ResumeSection />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
