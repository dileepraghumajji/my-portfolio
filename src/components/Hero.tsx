"use client";

import { resumeData } from '@/data/resume';
import { Section } from './Section';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Fade out and shrink as user scrolls down
  // range: 0px to 200px
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);
  const scale = useTransform(scrollY, [0, 200], [1, 0.8]);
  const y = useTransform(scrollY, [0, 200], [0, -20]);

  return (
    <Section className="pt-32 md:pt-48 pb-16">
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <motion.img 
            src={resumeData.avatarUrl} 
            alt={resumeData.name}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-primary mb-4 object-cover"
            style={{ opacity, scale, y }}
          />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground">
            {resumeData.name}
          </h1>
          <p className="text-xl text-muted-foreground font-medium">
            {resumeData.title}
          </p>
        </div>
        
        <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
          {resumeData.summary}
        </p>

        <div className="flex gap-4 pt-4">
          <a
            href={resumeData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
          >
            LinkedIn
          </a>
          <a
            href={resumeData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-primary font-medium text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </Section>
  );
};
