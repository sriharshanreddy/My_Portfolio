"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, Hotel, Bot, Code2, Database, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'

const projects = [
  {
    title: "Hotel Management System",
    description: "A comprehensive hotel management solution built with C++ featuring room booking, guest management, and automated billing. Implements efficient data structures for optimal performance.",
    icon: Hotel,
    image: "/projects/hotel-management.png",
    tech: ["C++", "STL", "OOP", "File Handling"],
    features: [
      "Real-time room availability tracking",
      "Guest check-in/check-out management",
      "Automated billing and invoice generation",
      "Data persistence with file handling"
    ],
    highlight: "Improved booking efficiency by 40%",
    github: "https://github.com/sriharshanreddy/Hotel-Management-System.git"
  },
  {
    title: "AI Product Review Analyzer",
    description: "An intelligent chatbot that analyzes product reviews using sentiment analysis. Built with Python Flask backend and integrated with Google Gemini API for natural language understanding.",
    icon: Bot,
    image: "/projects/ai-review-analyzer.png",
    tech: ["Python", "Flask", "JavaScript", "Gemini API"],
    features: [
      "Real-time sentiment analysis",
      "CSV/TXT file upload support",
      "Interactive chatbot interface",
      "Visual sentiment insights"
    ],
    highlight: "Processes 1000+ reviews per minute",
    github: "https://github.com/sriharshanreddy/Product-Review-Analyzer.git"
  },
  {
    title: "EduLearn Platform",
    description: "A secure learning management system with role-based access control. Built with React.js frontend and Node.js/Express backend featuring JWT authentication for teachers and students, comprehensive course management, and real-time communication.",
    icon: BookOpen,
    image: "/projects/edulearn.png",
    tech: ["React.js", "Node.js", "Express.js", "JWT", "MongoDB"],
    features: [
      "Secure JWT-based authentication with role separation",
      "Course creation and quiz management system",
      "Student enrollment and progress tracking",
      "File upload for study materials",
      "Email notifications for real-time communication"
    ],
    highlight: "Supports 500+ concurrent users with secure authentication",
    github: "https://github.com/sriharshanreddy/EduLearn-platform.git"
  }
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[150px] -translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-5xl mx-auto">
            <span className="text-primary font-mono text-sm">03.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Featured Projects</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="space-y-16 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Project Image/Preview */}
                <motion.div
                  className={`relative group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="aspect-video rounded-xl glass overflow-hidden relative">
                    {project.image ? (
                      <img 
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <project.icon className="w-24 h-24 text-primary/30" />
                        </div>
                      </>
                    )}
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-background/80 opacity-0 transition-opacity duration-300 hidden lg:flex lg:items-center lg:justify-center lg:gap-4 lg:group-hover:opacity-100">
                      <Button size="sm" variant="outline" className="gap-2" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>

                {/* Project Info */}
                <div className={`space-y-4 ${index % 2 === 1 ? 'lg:col-start-1 lg:text-right' : ''}`}>
                  <div className={`flex items-center gap-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                    <span className="text-primary font-mono text-sm">Featured Project</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">{project.title}</h3>
                  
                  <div className="p-5 rounded-lg glass">
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>

                  <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className={`space-y-2 ${index % 2 === 1 ? 'lg:ml-auto' : ''}`}>
                    {project.features.map((feature) => (
                      <li 
                        key={feature}
                        className={`flex items-center gap-2 text-sm text-muted-foreground ${
                          index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                        }`}
                      >
                        <Code2 className="h-3 w-3 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className={`pt-2 ${index % 2 === 1 ? 'lg:text-right' : ''}`}>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                      <Database className="h-4 w-4" />
                      {project.highlight}
                    </span>
                  </div>

                  <div className={`flex items-center gap-4 pt-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-5 w-5" />
                      <span className="sr-only">GitHub</span>
                    </a>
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
