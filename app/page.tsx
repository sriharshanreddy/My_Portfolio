"use client"

import { Loading } from '@/components/loading'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Achievements } from '@/components/achievements'
import { Training } from '@/components/training'
import { Certifications } from '@/components/certifications'
import { Education } from '@/components/education'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <>
      <Loading />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Training />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
