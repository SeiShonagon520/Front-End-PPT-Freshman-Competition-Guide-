import React, { useState } from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';
import { MessageSquare, ShieldAlert } from 'lucide-react';

interface FlashCard {
  id: number;
  question: string;
  answer: string;
}

const CARDS: FlashCard[] = [
  {
    id: 1,
    question: "评委毒舌：\nBAT都在做这个，\n你凭什么赢？",
    answer: "回答策略：\n避开正面战场。\n我们专注于[细分垂直场景]，在这个具体场景下，大厂看不上，小厂做不好。"
  },
  {
    id: 2,
    question: "评委质疑：\n你的数据\n是编的吧？",
    answer: "回答策略：\n展示数据来源。\n列出我们的[用户调研问卷]、[爬虫日志]截图，以及小规模试运行的真实流水。"
  },
  {
    id: 3,
    question: "评委无语：\n听了半天，\n不知道你在做什么。",
    answer: "回答策略：\n一句话电梯演讲。\n我们做的是[目标用户]在[特定场景]下的[具体痛点]解决方案，类似于[行业]的[知名产品]。"
  }
];

export const DefenseSlide: React.FC = () => {
  const [flippedId, setFlippedId] = useState<number | null>(null);

  return (
    <Section className="bg-void">
      <div className="text-center mb-12 z-10">
        <h2 className="text-4xl font-serif font-bold text-white">答辩模拟战场</h2>
        <p className="font-mono text-danger mt-2">BOSS_FIGHT: THE_DEFENSE</p>
        <p className="text-sm text-gray-500 mt-4">点击卡片翻转查看【防御策略】</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl px-4">
        {CARDS.map((card) => (
          <div 
            key={card.id} 
            className="relative flex-1 h-[400px] cursor-pointer perspective-1000 group"
            onClick={() => setFlippedId(flippedId === card.id ? null : card.id)}
          >
            <motion.div
              className="w-full h-full relative preserve-3d transition-all duration-500"
              animate={{ rotateY: flippedId === card.id ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front: The Attack */}
              <div className="absolute inset-0 backface-hidden bg-slate-900 border border-danger/50 p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <ShieldAlert className="w-16 h-16 text-danger mb-6" />
                <h3 className="text-xl font-serif font-bold text-white whitespace-pre-line leading-relaxed">
                  {card.question}
                </h3>
                <div className="absolute bottom-4 text-xs font-mono text-danger animate-pulse">
                  [ATTACK INCOMING]
                </div>
              </div>

              {/* Back: The Defense */}
              <div 
                className="absolute inset-0 backface-hidden bg-slate-800 border border-tech p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                style={{ transform: 'rotateY(180deg)' }}
              >
                <MessageSquare className="w-16 h-16 text-tech mb-6" />
                <h3 className="text-lg font-serif text-gray-300 whitespace-pre-line leading-relaxed">
                  {card.answer}
                </h3>
                <div className="absolute bottom-4 text-xs font-mono text-tech">
                  [DEFENSE SUCCESSFUL]
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
};