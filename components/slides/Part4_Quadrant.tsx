import React, { useState } from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';

interface QuadrantItem {
  id: number;
  name: string;
  x: number; // 0-100 (Difficulty)
  y: number; // 0-100 (Commercial Value)
  type: string;
  desc: string;
}

const ITEMS: QuadrantItem[] = [
  { id: 1, name: "ACM / CPC", x: 95, y: 20, type: "hardcore", desc: "纯粹的智力游戏。金牌=大厂免试。非天赋型选手慎入。" },
  { id: 2, name: "互联网+ / 挑战杯", x: 40, y: 90, type: "business", desc: "商业模式>代码。需要会写PPT、会讲故事的复合型人才。" },
  { id: 3, name: "数学建模", x: 80, y: 10, type: "academic", desc: "三天三夜不睡觉。论文写作能力至关重要。" },
  { id: 4, name: "大创 / 那些水赛", x: 20, y: 30, type: "easy", desc: "练手场。适合大一刷简历，但含金量有限。" },
  { id: 5, name: "服创 / 软件杯", x: 60, y: 70, type: "balanced", desc: "企业命题，比较务实。适合想进企业的实战派。" },
];

export const QuadrantSlide: React.FC = () => {
  const [active, setActive] = useState<QuadrantItem | null>(null);

  return (
    <Section className="bg-void">
      <h2 className="absolute top-10 text-3xl font-serif font-bold text-white z-10">赛道地图</h2>
      
      <div className="relative w-full max-w-3xl aspect-square border-2 border-slate-700 bg-slate-900/30 m-8">
        {/* Axes */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-500 z-0"></div>
        <div className="absolute left-0 bottom-0 w-0.5 h-full bg-slate-500 z-0"></div>
        
        {/* Labels */}
        <span className="absolute bottom-2 right-2 text-xs font-mono text-gray-400">COMMERCIAL_VALUE {'->'}</span>
        <span className="absolute top-2 left-2 text-xs font-mono text-gray-400 writing-mode-vertical">{'^'} TECH_DIFFICULTY</span>

        {/* Quadrant Lines */}
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-800 border-l border-dashed border-slate-600"></div>
        <div className="absolute left-0 right-0 top-1/2 h-px bg-slate-800 border-t border-dashed border-slate-600"></div>

        {/* Items */}
        {ITEMS.map((item) => (
          <motion.div
            key={item.id}
            className={`absolute w-6 h-6 rounded-full -ml-3 -mb-3 cursor-pointer z-10 flex items-center justify-center hover:z-20
              ${active?.id === item.id ? 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]' : 'bg-tech shadow-lg'}
            `}
            style={{ left: `${item.y}%`, bottom: `${item.x}%` }}
            whileHover={{ scale: 1.5 }}
            onClick={() => setActive(item)}
          >
             <div className="absolute -top-8 whitespace-nowrap text-xs font-bold text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
               {item.name}
             </div>
          </motion.div>
        ))}

        {/* Info Panel */}
        {active && (
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="absolute bottom-4 right-4 bg-slate-800/90 border border-tech p-6 max-w-sm backdrop-blur-md z-30 rounded-lg"
           >
             <h3 className="text-xl font-serif font-bold text-tech mb-2">{active.name}</h3>
             <p className="text-sm text-gray-300 font-serif leading-relaxed">
               {active.desc}
             </p>
             <div className="mt-4 flex gap-4 text-xs font-mono text-gray-500">
               <span>DIFF: {active.x}</span>
               <span>VAL: {active.y}</span>
             </div>
           </motion.div>
        )}
      </div>
    </Section>
  );
};