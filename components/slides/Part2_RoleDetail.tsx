import React from 'react';
import { Section } from '../Section';
import { LucideIcon } from 'lucide-react';

interface TechStackItem {
  name: string;
  level: string; // e.g., "REQUIRED", "OPTIONAL"
}

interface RoleDetailProps {
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  colorClass: string; // e.g., "text-tech"
  icon: React.ReactNode;
  stack: TechStackItem[];
}

export const RoleDetailSlide: React.FC<RoleDetailProps> = ({
  title,
  subtitle,
  description,
  quote,
  colorClass,
  icon,
  stack
}) => {
  return (
    <Section className="bg-void">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center md:items-start gap-12">
        
        {/* Left: Visual Identity */}
        <div className="w-full md:w-1/3 flex flex-col items-center text-center md:text-left md:items-start">
          <div className={`p-6 border-2 border-dashed border-opacity-30 rounded-xl mb-6 ${colorClass.replace('text-', 'border-')}`}>
            {icon}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-black text-white mb-2 uppercase">
            {title}
          </h1>
          <h2 className={`text-xl font-mono ${colorClass} mb-6`}>{subtitle}</h2>
          <p className="text-gray-400 font-serif leading-relaxed">
            {description}
          </p>
        </div>

        {/* Right: Data & Stack */}
        <div className="w-full md:w-2/3 bg-slate-900/40 p-8 border-l-4 border-slate-700 backdrop-blur-md">
          <h3 className="text-sm font-mono text-gray-500 mb-6 border-b border-gray-800 pb-2">
            CORE_COMPETENCY_MATRIX
          </h3>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            {stack.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-2xl font-bold text-white font-mono">{item.name}</span>
                <span className={`text-xs ${colorClass} opacity-70`}>{item.level}</span>
              </div>
            ))}
          </div>

          <div className="bg-black/50 p-6 rounded border border-gray-800 relative overflow-hidden group">
             <div className={`absolute w-1 h-full left-0 top-0 ${colorClass.replace('text-', 'bg-')}`} />
             <p className="font-serif text-xl text-gray-200 italic relative z-10">
               "{quote}"
             </p>
             <div className="absolute -right-4 -bottom-4 text-8xl opacity-5 text-gray-500 font-serif select-none">”</div>
          </div>
        </div>

      </div>
    </Section>
  );
};