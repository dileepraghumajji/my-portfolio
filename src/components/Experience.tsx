"use client";

import { resumeData } from '@/data/resume';
import { Section } from './Section';
import { SpotlightCard } from './SpotlightCard';
import { motion } from 'framer-motion';

export const Experience = () => {
  return (
    <Section id="experience">
        <motion.h2 
          className="text-2xl font-bold mb-12 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>
        
        <motion.div 
          className="space-y-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {resumeData.experience.map((company, index) => (
            <motion.div 
              key={index}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard className="!bg-transparent border-0 shadow-none hover:bg-muted/5 transition-colors">
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                    <h3 className="text-xl font-semibold text-foreground">{company.company}</h3>
                    <div className="text-muted-foreground font-mono text-sm">{company.period}</div>
                  </div>
                  
                  <div className="border-l border-border ml-1 pl-8 space-y-12">
                    {company.projects.map((project, pIndex) => (
                      <div key={pIndex} className="space-y-4">
                        <div>
                          <div className="flex flex-col md:flex-row md:items-baseline gap-2 justify-between">
                            <h4 className="text-lg font-medium text-foreground">{project.name}</h4>
                            <span className="text-sm text-muted-foreground">{project.period}</span>
                          </div>
                          {project.client && (
                            <div className="text-sm text-muted-foreground mt-1">
                              Client: {project.client} {project.domain && `| ${project.domain}`}
                            </div>
                          )}
                        </div>
                        
                        <div className="text-sm font-mono text-secondary-foreground bg-secondary p-2 rounded w-fit">
                          {project.techStack}
                        </div>

                        <ul className="list-disc leading-relaxed text-muted-foreground pl-4 space-y-2">
                          {project.description.map((desc, dIndex) => (
                            <li key={dIndex}>{desc}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
    </Section>
  );
};
