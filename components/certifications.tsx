"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const certifications = [
  {
    title: "Generative AI Certification",
    provider: "Infosys Springboard",
    date: "2024",
    description: "Completed comprehensive certification program covering generative AI fundamentals, prompt engineering, and practical applications of large language models.",
    skills: ["Generative AI", "Prompt Engineering", "LLMs", "Natural Language Processing"],
    image: "/certificates/generative-ai.png",
    credential: "/certificates/generative-ai.png"
  },
  {
    title: "Cloud Computing",
    provider: "NPTEL - Indian Institute of Technology",
    date: "2024",
    description: "Successfully completed NPTEL course on Cloud Computing, gaining knowledge in cloud architecture, services, deployment models and cloud security.",
    skills: ["Cloud Architecture", "AWS/Azure", "Deployment", "Cloud Security", "Scalability"],
    image: "/certificates/nptel-cloud.png",
    credential: "/certificates/nptel-cloud.png"
  },
  {
    title: "Oracle Data Analytics",
    provider: "Oracle Academy",
    date: "2024",
    description: "Professional certification in Oracle database design, SQL optimization, and data analytics techniques for enterprise applications.",
    skills: ["Oracle Database", "SQL", "Data Analytics", "Performance Tuning"],
    image: "/certificates/oracle-data.png",
    credential: "/certificates/oracle-data.png"
  }
]

export function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="certifications" className="py-16 sm:py-20 lg:py-24 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-primary/5 blur-[150px] -translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-6xl mx-auto">
            <span className="text-primary font-mono text-sm">07.</span>
            <h2 className="text-2xl sm:text-4xl font-bold">Certifications</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div className="h-full rounded-xl glass p-6 hover:border-primary/30 transition-all duration-300 flex flex-col">
                  {/* Certificate Image */}
                  <div className="mb-4">
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 via-accent/10 to-transparent overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
                      {cert.image ? (
                        <img 
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Award className="w-12 h-12 text-primary/40" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-primary font-medium mt-1">{cert.provider}</p>
                    </div>
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                    <Calendar className="h-3 w-3" />
                    {cert.date}
                  </div>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-grow line-clamp-2">
                    {cert.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-primary/5 text-primary border border-primary/10 hover:border-primary/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <Button
                    size="sm"
                    className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-xs"
                  >
                    <a 
                      href={cert.credential} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full"
                    >
                      <ExternalLink className="h-3 w-3" />
                      View Certificate
                    </a>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
