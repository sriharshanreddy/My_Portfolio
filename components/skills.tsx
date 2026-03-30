"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "C", level: 85 },
      { name: "C++", level: 90 },
      { name: "Python", level: 85 },
      { name: "Java", level: 75 },
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React.js", level: 80 },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "PHP", level: 70 },
      { name: "Flask", level: 75 },
      { name: "REST APIs", level: 80 },
    ]
  },
  {
    title: "Tools & Database",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 90 },
      { name: "MySQL", level: 80 },
      { name: "VS Code", level: 95 },
    ]
  }
]

const techIcons = [
  { name: "C++", color: "#00599C" },
  { name: "Python", color: "#3776AB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "React", color: "#61DAFB" },
  { name: "Node.js", color: "#339933" },
  { name: "Git", color: "#F05032" },
  { name: "MySQL", color: "#4479A1" },
  { name: "HTML5", color: "#E34F26" },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-accent/5 blur-[120px]" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-4xl mx-auto">
            <span className="text-primary font-mono text-sm">02.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Skills & Technologies</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Tech Icons Marquee */}
          <div className="mb-16 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex gap-8 items-center justify-center flex-wrap"
            >
              {techIcons.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div 
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl glass flex items-center justify-center text-xl sm:text-2xl font-bold"
                    style={{ color: tech.color }}
                  >
                    {tech.name.slice(0, 2)}
                  </div>
                  <span className="text-xs text-muted-foreground">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + categoryIndex * 0.1 }}
                className="p-6 rounded-xl glass"
              >
                <h3 className="text-lg font-semibold mb-6 text-primary">{category.title}</h3>
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-foreground">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1, 
                            delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
