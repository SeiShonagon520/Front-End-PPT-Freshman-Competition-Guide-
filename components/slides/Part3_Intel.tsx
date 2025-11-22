import React, { useState } from 'react';
import { Section } from '../Section';
import { Lock, Unlock, ExternalLink, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const SECRETS = [
  { id: 1, label: "一级情报源", value: "校教务处官网 / 培养方案", desc: "规则制定者。不想挂科必读。" },
  { id: 2, label: "技术外挂", value: "GitHub / StackOverflow", desc: "抄代码不是罪，不会抄才是。" },
  { id: 3, label: "比赛真题", value: "往届获奖论文库", desc: "不要从零开始，站在巨人的肩膀上。" },
  { id: 4, label: "视频导师", value: "B站大学 (MIT/CS61A)", desc: "你的老师可能照本宣科，但网上的大师不会。" },
];

export const IntelSlide: React.FC = () => {
  const [unlocked, setUnlocked] = useState<number[]>([]);

  const toggleLock = (id: number) => {
    if (unlocked.includes(id)) return;
    setUnlocked([...unlocked, id]);
  };

  return (
    <Section className="bg-void">
      <div className="w-full max-w-4xl border-t-4 border-alert bg-slate-900/80 p-8 md:p-12 shadow-2xl relative">
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-alert text-black px-6 py-2 font-black font-mono tracking-widest uppercase">
          Top Secret // Intel
        </div>

        <div className="space-y-6 mt-6">
          {SECRETS.map((secret) => {
            const isUnlocked = unlocked.includes(secret.id);
            
            return (
              <div 
                key={secret.id}
                onClick={() => toggleLock(secret.id)}
                className={`relative p-4 border ${isUnlocked ? 'border-tech bg-tech/10' : 'border-slate-700 bg-slate-800'} transition-all duration-300 cursor-pointer group overflow-hidden`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-gray-500 uppercase tracking-wider">{secret.label}</span>
                  {isUnlocked ? <Unlock size={16} className="text-tech" /> : <Lock size={16} className="text-gray-600" />}
                </div>

                <div className="relative">
                  <h3 className={`text-xl font-serif font-bold ${isUnlocked ? 'text-white' : 'text-slate-700 blur-sm'}`}>
                    {secret.value}
                  </h3>
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center text-alert font-mono text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      [CLICK TO DECRYPT]
                    </div>
                  )}
                </div>

                {isUnlocked && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-gray-400 text-sm mt-2 border-t border-tech/20 pt-2 font-serif"
                  >
                    {secret.desc}
                  </motion.p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs font-mono text-gray-600">
            ACCESS_LOG: USER_ID_{Math.floor(Math.random() * 9999)} APPROVED
          </p>
        </div>
      </div>
    </Section>
  );
};