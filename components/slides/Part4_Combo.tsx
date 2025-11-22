import React from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';
import { ArrowRight, FileCode, Presentation, Award, Briefcase } from 'lucide-react';

const STEPS = [
  { id: 1, title: "C语言大作业", icon: <FileCode size={32}/>, desc: "完成基础代码功能" },
  { id: 2, title: "大创项目", icon: <Presentation size={32}/>, desc: "包装PPT，立项申请经费" },
  { id: 3, title: "互联网+比赛", icon: <Award size={32}/>, desc: "制作商业计划书，路演" },
  { id: 4, title: "完美简历", icon: <Briefcase size={32}/>, desc: "写入实习经历与项目经验" },
];

export const ComboSlide: React.FC = () => {
  return (
    <Section className="bg-void">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-white">一鱼多吃策略</h2>
        <p className="font-mono text-strategy mt-2">STRATEGY: PROJECT_RECYCLING</p>
      </div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 hidden md:block -z-10"></div>

        {STEPS.map((step, index) => (
          <React.Fragment key={step.id}>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative bg-slate-900 border border-slate-700 p-6 w-64 h-64 flex flex-col items-center justify-center text-center rounded-lg hover:border-strategy hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] transition-all duration-300 group"
            >
              <div className="mb-4 text-gray-400 group-hover:text-strategy transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 font-mono">{step.desc}</p>
              
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-slate-800 border border-slate-600 rounded-full flex items-center justify-center font-mono text-xs font-bold">
                {index + 1}
              </div>
            </motion.div>

            {index < STEPS.length - 1 && (
              <div className="md:hidden text-gray-600">
                <ArrowRight size={24} className="rotate-90 md:rotate-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-16 p-4 bg-strategy/10 border border-strategy/30 rounded text-center max-w-2xl">
        <p className="text-white font-serif">
          "不要为了比赛而比赛。用一个核心项目，打通四年的学分、奖项与简历。"
        </p>
      </div>
    </Section>
  );
};