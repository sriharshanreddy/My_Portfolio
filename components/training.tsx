"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Calendar, Code2, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'

const trainings = [
  {
    title: "Summer Term Training - Data Structures & Algorithms",
    provider: "Centre of Professional Enhancement by LPU",
    date: "Jun 2025 - Jul 2025",
    description: "Completed a structured training program focused on core data structures, algorithms, and computational logic to strengthen problem-solving efficiency. Applied theoretical concepts to develop a Hotel Management System using C++ and STL containers.",
    highlights: [
      "Mastered core data structures: vector, map, queue, and stack",
      "Developed Hotel Management System using C++ and STL containers",
      "Improved program execution and memory utilization by 30%",
      "Strengthened computational logic and algorithmic problem-solving"
    ],
    skills: ["C++", "Data Structures", "Algorithms", "STL", "Problem Solving"],
    image: "/training/summer-training.png",
    credential: "/training/summer-training.png"
  }
]

export function Training() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="training" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-accent/5 blur-[150px] translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-6xl mx-auto">
            <span className="text-primary font-mono text-sm">06.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Training Programs</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {trainings.map((training, index) => (
              <motion.div
                key={training.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div className="rounded-xl glass p-5 sm:p-6 hover:border-primary/30 transition-all duration-300 flex flex-col lg:flex-row gap-5 sm:gap-6">
                  {/* Image */}
                  <div className="lg:w-1/3 flex-shrink-0">
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 via-accent/10 to-transparent overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
                      {training.image ? (
                        <img 
                          src={training.image}
                          alt={training.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen className="w-12 h-12 text-primary/40" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {training.title}
                        </h3>
                        <p className="text-sm font-medium text-primary">{training.provider}</p>
                      </div>
                      <span className="text-xs font-mono text-primary/70 bg-primary/10 px-3 py-1 rounded whitespace-nowrap">
                        {index + 1}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                      <Calendar className="h-3 w-3" />
                      {training.date}
                    </div>
                    
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                      {training.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-4">
                      {training.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                          <Code2 className="h-3 w-3 text-primary flex-shrink-0 mt-0.5" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {training.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-primary/5 text-primary border border-primary/10 hover:border-primary/30 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <Button
                      size="lg"
                      className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6 text-sm"
                    >
                      <a 
                        href={training.credential} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full"
                      >
                        <Eye className="h-4 w-4" />
                        View Certificate
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
