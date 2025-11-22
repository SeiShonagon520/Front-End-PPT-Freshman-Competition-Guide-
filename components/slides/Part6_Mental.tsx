import React from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';

export const MentalSlide: React.FC = () => {
  return (
    <Section className="bg-void relative overflow-hidden">
      {/* Calm Waves Background - Simulated with gradient animations */}
      <div className="absolute inset-0 bg-gradient-to-b from-void to-[#0f172a] z-0" />
      
      {/* Animated Circles */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-tech/10 rounded-full"
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-strategy/10 rounded-full"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative z-10 text-center max-w-3xl px-6">
        <h2 className="text-5xl md:text-6xl font-serif text-white mb-12 leading-snug">
          "比赛是<span className="text-tech">无限游戏</span>。<br/>
          赢了是经历，输了是阅历。"
        </h2>
        
        <div className="h-px w-24 bg-gray-700 mx-auto mb-12"></div>

        <p className="text-xl text-gray-400 font-serif leading-relaxed">
          大学四年的终点不是一张奖状，<br/>
          而是一个<span className="text-white">更加强壮的你</span>。
        </p>
        
        <p className="mt-12 font-mono text-sm text-gray-600">
          SYSTEM_STATUS: PEACEFUL
        </p>
      </div>
    </Section>
  );
};