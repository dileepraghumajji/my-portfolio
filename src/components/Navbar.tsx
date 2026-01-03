"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { resumeData } from '@/data/resume';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Text: Visible at top, fades out
  const textOpacity = useTransform(scrollY, [0, 200], [1, 0]);
  const textScale = useTransform(scrollY, [0, 200], [1, 0.8]);
  const textDisplay = useTransform(scrollY, (pos) => (pos > 200 ? 'none' : 'block'));

  // Avatar: Hidden at top, fades in
  const avatarOpacity = useTransform(scrollY, [0, 200], [0, 1]);
  const avatarScale = useTransform(scrollY, [0, 200], [0.5, 1]);
  const avatarRotate = useTransform(scrollY, [0, 200], [-30, 0]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="relative flex items-center justify-center min-w-[100px] gap-2 font-bold text-lg tracking-tight hover:opacity-80 transition-opacity">
           {/* Text Logo: Dileep */}
           <motion.span
             className="absolute left-0 text-xl font-extrabold tracking-tighter"
             style={{ opacity: textOpacity, scale: textScale, display: textDisplay }}
           >
             Dileep.
           </motion.span>

           {/* Avatar Logo */}
           <motion.img 
            src={resumeData.avatarUrl} 
            alt="DK"
            className="w-10 h-10 rounded-full border-2 border-primary object-cover"
            style={{ opacity: avatarOpacity, scale: avatarScale, rotate: avatarRotate }}
          />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">Experience</Link>
          <Link href="#skills" className="text-muted-foreground hover:text-foreground transition-colors">Skills</Link>
          <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          <Link 
            href="#messages" 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
          >
            <span>Leave a message</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-red-500">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </Link>
          <div className="pl-2 border-l border-border flex items-center">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isOpen ? <path d="M18 6 6 18M6 6l12 12"/> : <path d="M3 12h18M3 6h18M3 18h18"/>}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="flex flex-col p-6 space-y-4 text-sm font-medium">
            <Link 
              href="#experience" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Experience
            </Link>
            <Link 
              href="#skills" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </Link>
            <Link 
              href="#contact" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link 
              href="#messages" 
              className="flex items-center gap-2 text-primary font-semibold"
              onClick={() => setIsOpen(false)}
            >
              <span>Leave a message</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-red-500">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </Link>
            <div className="pt-4 border-t border-border flex items-center gap-4">
              <span className="text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
