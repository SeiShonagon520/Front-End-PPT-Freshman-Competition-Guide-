import React, { useState, useEffect } from 'react';
import { Section } from '../Section';
import { Terminal } from 'lucide-react';

export const BootSlide: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    const sequence = [
      "SYSTEM_CHECK_INIT...",
      "LOADING_KERNEL...",
      "TARGET_ID: FRESHMAN_001",
      "STATUS: CONFUSED",
      "ERROR: DIRECTION_NOT_FOUND",
      "INITIATING_SURVIVAL_PROTOCOL..."
    ];

    let currentLine = 0;

    const timer = setInterval(() => {
      if (currentLine < sequence.length) {
        setLines(prev => [...prev, sequence[currentLine]]);
        currentLine++;
      } else {
        clearInterval(timer);
        setTimeout(() => setShowTitle(true), 500);
      }
    }, 400);

    return () => clearInterval(timer);
  }, []);

  return (
    <Section className="bg-void text-alert font-mono items-start justify-center pl-[10%]">
      <div className="max-w-3xl w-full">
        <div className="flex items-center gap-2 mb-8 opacity-50">
          <Terminal size={24} />
          <span>/bin/bash</span>
        </div>
        
        <div className="space-y-2 text-lg md:text-xl">
          {lines.map((line, index) => (
            <div key={index} className="flex">
              <span className="mr-2 opacity-50">[{String(index).padStart(2, '0')}]</span>
              <span className="animate-pulse">{'>'}</span>
              <span className="ml-2">{line}</span>
            </div>
          ))}
        </div>

        {showTitle && (
          <div className="mt-16 animate-[fadeIn_1s_ease-in-out]">
            <h1 className="text-4xl md:text-7xl font-serif font-black text-tech tracking-tighter leading-tight mb-4">
              大学竞赛<br/>生存指南
            </h1>
            <p className="text-xl md:text-2xl text-white font-serif italic">
              从青铜到王者的逆袭之路
            </p>
            <div className="mt-8 p-2 border border-dashed border-alert inline-block text-sm">
              Scroll Down to Begin ▼
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};