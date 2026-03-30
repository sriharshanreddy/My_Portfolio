"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Code2, Brain, Lightbulb, Target } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: "Problem Solver",
    description: "Strong foundation in Data Structures & Algorithms with a passion for writing clean, efficient code."
  },
  {
    icon: Brain,
    title: "AI Explorer",
    description: "Enthusiastic about artificial intelligence and its real-world applications in solving complex problems."
  },
  {
    icon: Lightbulb,
    title: "Quick Learner",
    description: "Constantly expanding my skill set by learning new technologies and staying updated with industry trends."
  },
  {
    icon: Target,
    title: "Goal Oriented",
    description: "Focused on delivering high-quality solutions that make a meaningful impact."
  }
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-primary/5 blur-[100px] -translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <span className="text-primary font-mono text-sm">01.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">About Me</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid lg:grid-cols-5 gap-8 md:gap-12 items-start">
            <div className="lg:col-span-3 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              >
                {"Hello! I'm "}
                <span className="text-foreground font-medium">Sriharshan Reddy</span>
                {", a passionate Computer Science student with a keen interest in Full Stack Development and Artificial Intelligence."}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-muted-foreground leading-relaxed"
              >
                My journey in tech started with a curiosity about how things work behind the screen. 
                Today, I channel that curiosity into building web applications, exploring AI technologies, 
                and solving complex algorithmic problems.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-muted-foreground leading-relaxed"
              >
                {"I believe in the power of technology to transform ideas into reality. Whether it's "}
                creating intuitive user interfaces, building robust backend systems, or integrating 
                AI capabilities into applications, I approach each project with enthusiasm and dedication.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="lg:col-span-2 relative group"
            >
              <div className="relative aspect-square rounded-full overflow-hidden glass p-1">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative">
                  <Image
                    src="/profile-hero.png"
                    alt="Sriharshan Reddy"
                    fill
                    className="object-cover rounded-full"
                    priority
                  />
                </div>
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 group-hover:border-primary/40 transition-colors" />
              </div>
              {/* Decorative offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-full border-2 border-primary/10 -z-10 hidden sm:block" />
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="group p-6 rounded-xl glass hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
