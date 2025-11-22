import React from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';

const SOFTWARE_LIST = [
  "GitHub Copilot (Free)",
  "JetBrains All Products (Free)",
  "Notion Education (Plus Plan)",
  "Azure Student ($100 Credit)",
  "AWS Educate (Free Tier)",
  "Autodesk (Free)",
  "DigitalOcean (Credit)",
  "Namecheap (Free Domain)"
];

export const SoftwareSlide: React.FC = () => {
  return (
    <Section className="bg-void overflow-hidden">
      <div className="max-w-4xl text-center mb-12 z-10">
        <h2 className="text-5xl font-serif font-black text-white mb-4">
          你的<span className="text-alert underline decoration-wavy">.edu邮箱</span><br/>
          价值百万
        </h2>
        <p className="font-mono text-gray-400 text-lg">
          DON'T PAY FOR TOOLS. THE INDUSTRY WANTS YOU HOOKED.
        </p>
      </div>

      {/* Marquee Container */}
      <div className="w-full bg-slate-900/50 border-y border-slate-700 py-12 relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-void to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-void to-transparent z-10" />
        
        <motion.div 
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ 
            repeat: Infinity, 
            duration: 20, 
            ease: "linear" 
          }}
        >
          {[...SOFTWARE_LIST, ...SOFTWARE_LIST, ...SOFTWARE_LIST].map((item, i) => (
            <div 
              key={i} 
              className="text-3xl md:text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-tech to-strategy opacity-80"
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-12 max-w-2xl text-center">
        <p className="font-serif text-gray-500 italic">
          "学会使用这些工业级工具，你已经领先同龄人一个身位。"
        </p>
      </div>
    </Section>
  );
};