import React, { useState } from 'react';
import { Section } from '../Section';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, AlertCircle } from 'lucide-react';
import { BubbleItem } from '../../types';

const INITIAL_BUBBLES: BubbleItem[] = [
  { id: 1, text: "同辈压力", x: 20, y: 30 },
  { id: 2, text: "绩点焦虑", x: 70, y: 20 },
  { id: 3, text: "毫无特长", x: 50, y: 50 },
  { id: 4, text: "不知道做什么", x: 30, y: 70 },
  { id: 5, text: "害怕失败", x: 80, y: 60 },
];

export const AnxietySlide: React.FC = () => {
  const [bubbles, setBubbles] = useState<BubbleItem[]>(INITIAL_BUBBLES);
  const [cleared, setCleared] = useState(false);

  const popBubble = (id: number) => {
    const remaining = bubbles.filter(b => b.id !== id);
    setBubbles(remaining);
    if (remaining.length === 0) {
      setCleared(true);
    }
  };

  return (
    <Section className="bg-void relative">
      <div className="absolute top-10 left-10 md:left-20 z-10">
        <h2 className="text-4xl font-serif font-bold text-white mb-2">第一步：清理缓存</h2>
        <p className="font-mono text-gray-400 text-sm">Mission: 点击销毁所有负面情绪</p>
      </div>

      <div className="relative w-full h-3/4 max-w-5xl mx-auto">
        <AnimatePresence>
          {bubbles.map((bubble) => (
            <motion.div
              key={bubble.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{
                y: { repeat: Infinity, duration: 3 + Math.random() * 2, ease: "easeInOut" },
                x: { repeat: Infinity, duration: 4 + Math.random() * 2, ease: "easeInOut" }
              }}
              style={{
                position: 'absolute',
                left: `${bubble.x}%`,
                top: `${bubble.y}%`,
              }}
              className="cursor-pointer group"
              onClick={() => popBubble(bubble.id)}
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-slate-900/80 border border-gray-700 backdrop-blur-sm flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:bg-danger/20 hover:border-danger transition-colors duration-300">
                <span className="font-serif font-bold text-gray-300 group-hover:text-danger transition-colors">
                  {bubble.text}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {cleared && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
             <div className="bg-alert/10 p-8 border border-alert rounded-lg backdrop-blur-md">
               <AlertCircle className="w-12 h-12 text-alert mx-auto mb-4" />
               <h3 className="text-2xl font-bold text-alert font-mono mb-2">SYSTEM_CLEAN</h3>
               <p className="text-white font-serif">焦虑已被物理消除。保持清醒。</p>
             </div>
          </motion.div>
        )}
      </div>
      
      {!cleared && (
        <div className="absolute bottom-10 flex items-center text-gray-500 text-sm font-mono animate-pulse">
          <Trash2 size={16} className="mr-2" />
          CLICK OBJECTS TO DESTROY
        </div>
      )}
    </Section>
  );
};