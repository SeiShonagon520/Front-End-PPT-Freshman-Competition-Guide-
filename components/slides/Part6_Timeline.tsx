import React from 'react';
import { Section } from '../Section';
import { motion } from 'framer-motion';

const STAGES = [
  { year: "大一", title: "筑基", desc: "刷高绩点，学好C语言，加入一个实验室。", color: "text-gray-400" },
  { year: "大二", title: "实战", desc: "参加大创、互联网+，拿几个省奖练手。", color: "text-tech" },
  { year: "大三", title: "实习", desc: "去大厂实习，或者冲击ACM金牌/顶级论文。", color: "text-strategy" },
  { year: "大四", title: "传承", desc: "保研/Offer到手，把经验传给下一届。", color: "text-alert" },
];

export const TimelineSlide: React.FC = () => {
  return (
    <Section className="bg-void">
      <div className="flex flex-col md:flex-row w-full h-full max-w-6xl py-12">
        
        {/* Header */}
        <div className="md:w-1/3 flex flex-col justify-center p-8">
          <h2 className="text-6xl font-serif font-black text-white mb-6 leading-tight">
            大学四年<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech to-strategy">
              通关路径
            </span>
          </h2>
          <p className="font-mono text-gray-500">
            TIMELINE_SIMULATION_2024-2028
          </p>
        </div>

        {/* Timeline */}
        <div className="md:w-2/3 relative flex flex-col justify-between py-8 pl-8 md:pl-20 border-l border-gray-800">
          {/* Moving Line */}
          <motion.div 
            className="absolute left-[-2px] top-0 w-1 bg-gradient-to-b from-tech via-strategy to-alert"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "linear" }}
          />

          {STAGES.map((stage, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.5, duration: 0.5 }}
              className="relative"
            >
              {/* Dot */}
              <div className="absolute -left-[41px] md:-left-[89px] top-2 w-5 h-5 bg-void border-2 border-white rounded-full z-10" />
              
              <div className="mb-1">
                <span className="font-mono text-2xl font-bold text-white mr-4">{stage.year}</span>
                <span className={`font-serif text-3xl font-black ${stage.color}`}>{stage.title}</span>
              </div>
              <p className="text-gray-400 font-serif text-lg mt-2 max-w-md">
                {stage.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};