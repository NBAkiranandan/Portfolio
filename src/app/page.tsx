import { Feedback } from '@/components/feedback'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { projects, siteConfig as me } from '@/data/portfolio'
import { Education, Achievements } from '@/components/education'
import { ResumeSection } from '@/components/resume/ResumeSection'
import { Blog } from '@/components/blog'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { ScrollProgressBar } from '@/components/motion'

export const metadata = { alternates: { canonical: '/' } }
export default function Home() {
  return (
    <div className="relative min-h-screen bg-basepage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Person',
                '@id': me.siteUrl + '/#person',
                name: me.name,
                jobTitle: 'Software Engineer',
                url: me.siteUrl,
                sameAs: [me.github, me.linkedin],
                affiliation: {
                  '@type': 'CollegeOrUniversity',
                  name: 'Aditya University',
                },
                knowsAbout: [
                  'Java',
                  'Spring Boot',
                  'Full-stack development',
                  'Retrieval-augmented generation',
                ],
              },
              ...projects.map((p) => ({
                '@type': 'SoftwareSourceCode',
                name: p.title,
                url: me.siteUrl + '/#' + p.id,
                description: p.tagline,
                codeRepository: p.github,
                author: { '@id': me.siteUrl + '/#person' },
                keywords: p.tech.join(', '),
              })),
            ],
          }).replace(/</g, '\\u003c'),
        }}
      />
      <ScrollProgressBar />
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <ResumeSection />
        <Blog />
        <Contact />
        <Feedback />
      </main>
      <Footer />
    </div>
  )
}
