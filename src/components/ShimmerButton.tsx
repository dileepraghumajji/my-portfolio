"use client";

import React from 'react';

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  href?: string; // If provided, renders as an anchor tag
  target?: string;
  rel?: string;
}

export const ShimmerButton = ({ 
  children, 
  variant = 'primary', 
  className = "", 
  href,
  ...props 
}: ShimmerButtonProps) => {

  const baseStyles = "relative inline-flex items-center justify-center overflow-hidden rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary: "bg-background text-foreground border border-input hover:bg-accent hover:text-accent-foreground",
  };

  const shimmerEffect = (
    <div className="absolute inset-0 -translate-x-[100%] animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
  );

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && shimmerEffect}
    </>
  );

  // Combine classes
  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a 
        href={href} 
        className={combinedClassName}
        {...props as React.AnchorHTMLAttributes<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  return (
    <button 
      className={combinedClassName}
      {...props}
    >
      {content}
    </button>
  );
};
