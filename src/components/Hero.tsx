"use client";

import { resumeData } from '@/data/resume';
import { Section } from './Section';
import { ShimmerButton } from './ShimmerButton';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Fade out and shrink as user scrolls down
  // range: 0px to 200px
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);
  const scale = useTransform(scrollY, [0, 200], [1, 0.8]);
  const y = useTransform(scrollY, [0, 200], [0, -20]);

  return (
    <Section className="pt-32 md:pt-48 pb-16 relative">
      {/* Aurora Background */}
      <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.5, 0.3], 
            scale: [1, 1.2, 1],
            x: [0, 50, 0]
          }} 
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            opacity: [0.2, 0.4, 0.2], 
            scale: [1, 1.1, 1],
            x: [0, -30, 0]
          }} 
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-[10%] right-[20%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" 
        />
      </div>

      <motion.div 
        className="space-y-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        <motion.div 
          className="flex flex-col gap-2"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
        >
          <motion.img 
            src={resumeData.avatarUrl} 
            alt={resumeData.name}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-primary mb-4 object-cover"
            style={{ opacity, scale, y }}
          />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 pb-2">
            {resumeData.name}
          </h1>
          <p className="text-xl text-muted-foreground font-medium">
            {resumeData.title}
          </p>
        </motion.div>
        
        <motion.p 
          className="max-w-xl text-lg text-muted-foreground leading-relaxed"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
        >
          {resumeData.summary}
        </motion.p>

        <motion.div 
          className="flex gap-4 pt-4"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
        >
          <ShimmerButton
            href={resumeData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-sm"
          >
            LinkedIn
          </ShimmerButton>
          <ShimmerButton
            variant="secondary"
            href={resumeData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-sm"
          >
            GitHub
          </ShimmerButton>
        </motion.div>
      </motion.div>
    </Section>
  );
};
