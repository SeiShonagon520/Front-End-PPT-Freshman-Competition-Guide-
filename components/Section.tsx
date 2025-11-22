import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id }) => {
  return (
    <section 
      id={id}
      className={`h-screen w-full snap-start flex flex-col items-center justify-center relative overflow-hidden px-4 md:px-12 py-8 ${className}`}
    >
      {children}
    </section>
  );
};