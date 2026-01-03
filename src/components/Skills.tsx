"use client";

import { resumeData } from '@/data/resume';
import { Section } from './Section';
import { SpotlightCard } from './SpotlightCard';
import { motion } from 'framer-motion';

export const Skills = () => {
  return (
    <Section id="skills">
        <motion.h2 
          className="text-2xl font-bold mb-12 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Technical Skills
        </motion.h2>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {Object.entries(resumeData.skills).map(([category, items]) => (
            <motion.div 
              key={category}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard>
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-md border border-border/50 transition-colors cursor-default hover:bg-secondary/80"
                      >
                        {skill}
                      </span>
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
