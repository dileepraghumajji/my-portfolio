import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const Section = ({ id, className = "", children }: SectionProps) => {
  return (
    <section id={id} className={`py-16 md:py-24 px-6 md:px-12 max-w-4xl mx-auto ${className}`}>
      {children}
    </section>
  );
};
