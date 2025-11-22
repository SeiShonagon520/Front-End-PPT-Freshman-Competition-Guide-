import React from 'react';
import { Section } from '../Section';
import { Skull, XCircle } from 'lucide-react';

const FAILURES = [
  "PPT 太丑，评委没看清重点",
  "队友跑路，项目烂尾",
  "最后一天才提交，系统崩溃",
  "技术很牛，但完全没有商业逻辑",
  "答辩时和评委吵架"
];

export const GraveyardSlide: React.FC = () => {
  return (
    <Section className="bg-black relative overflow-hidden">
      {/* Background Glitch Elements */}
      <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-5 bg-cover mix-blend-screen pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center max-w-4xl w-full">
        <div className="flex items-center gap-4 mb-12 animate-pulse">
          <Skull size={48} className="text-danger" />
          <h2 className="text-5xl font-serif font-black text-white tracking-tighter">
            失败<span className="text-danger line-through decoration-4 decoration-white">博物馆</span>
          </h2>
          <Skull size={48} className="text-danger" />
        </div>

        <div className="w-full space-y-4">
          {FAILURES.map((fail, index) => (
            <div 
              key={index}
              className="w-full p-6 border-l-8 border-danger bg-zinc-900/80 backdrop-blur-sm flex items-center justify-between group hover:bg-danger/10 transition-colors"
            >
              <span className="font-mono text-2xl text-gray-500 mr-6 font-bold">0{index + 1}</span>
              <span className="font-serif text-xl text-gray-300 group-hover:text-white flex-1">
                {fail}
              </span>
              <XCircle className="text-gray-600 group-hover:text-danger transition-colors" />
            </div>
          ))}
        </div>

        <div className="mt-12 p-4 border border-dashed border-gray-600 text-gray-500 font-mono text-sm">
          CAUTION: HISTORY_REPEATS_ITSELF
        </div>
      </div>
    </Section>
  );
};