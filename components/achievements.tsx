"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'

const achievements = [
  {
    icon: Trophy,
    title: "Hackathon Top 20",
    event: "Tech Innovation Hackathon 2024",
    description: "Participated in a 24-hour hackathon competition and built an innovative AI-powered solution for real-time problem-solving. Collaborated effectively with the team and demonstrated strong technical skills, creativity, and problem-solving under pressure.",
    achievements: [
      "Ranked in the Top 20 among 50+ competing teams",
      "Built scalable full-stack application",
      "Presented solution to industry judges",
      "Received mentorship from tech leaders"
    ],
    category: "hackathon",
    image: "/achievements/hackathon.jpeg"
  }
]

export function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="achievements" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-[120px]" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-6xl mx-auto">
            <span className="text-primary font-mono text-sm">04.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Achievements</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div className="rounded-xl glass p-5 sm:p-6 hover:border-primary/30 transition-all duration-300 flex flex-col lg:flex-row gap-5 sm:gap-6">
                  {/* Image */}
                  <div className="lg:w-1/3 flex-shrink-0">
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 via-accent/10 to-transparent overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
                      {achievement.image ? (
                        <img 
                          src={achievement.image}
                          alt={achievement.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <achievement.icon className="w-12 h-12 text-primary/40" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                          <achievement.icon className="h-5 w-5 text-primary" />
                          {achievement.title}
                        </h3>
                        <p className="text-sm font-medium text-primary mt-1">{achievement.event}</p>
                      </div>
                      <span className="text-xs font-mono text-primary/70 bg-primary/10 px-3 py-1 rounded capitalize whitespace-nowrap">
                        {achievement.category}
                      </span>
                    </div>
                    
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                      {achievement.description}
                    </p>

                    {/* Key Achievements */}
                    <ul className="space-y-2 mb-4">
                      {achievement.achievements.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                          <Trophy className="h-3 w-3 text-accent flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      size="lg"
                      className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6 text-sm"
                    >
                      <a 
                        href={achievement.image} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full"
                      >
                        <Trophy className="h-4 w-4" />
                        View Achievement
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
