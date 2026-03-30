"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    period: "2022 - 2026",
    description: "Pursuing Bachelor of Technology with focus on software development, algorithms, and artificial intelligence.",
    current: true
  },
  {
    degree: "Intermediate (12th)",
    institution: "Sri Vidya Junior College",
    location: "Telangana, India",
    period: "2020 - 2022",
    description: "Completed higher secondary education with Mathematics, Physics, and Chemistry.",
    current: false
  },
  {
    degree: "Secondary School (10th)",
    institution: "Alphores High School",
    location: "Telangana, India",
    period: "2020",
    description: "Completed secondary education with distinction, developing early interest in technology and programming.",
    current: false
  }
]

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-primary/5 blur-[100px] -translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-4xl mx-auto">
            <span className="text-primary font-mono text-sm">05.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Education</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group relative"
              >
                <div className={`h-full p-6 rounded-xl glass transition-all duration-300 hover:border-primary/30 ${
                  item.current ? 'border-primary/20' : ''
                }`}>
                  {item.current && (
                    <span className="absolute -top-3 right-4 px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                      Current
                    </span>
                  )}
                  
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.degree}
                  </h3>
                  
                  <p className="text-sm font-medium text-primary mb-3">{item.institution}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {item.period}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
