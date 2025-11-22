import React from 'react';
import { Section } from '../Section';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const DATA = [
  { name: '报名人数', value: 1000, color: '#334155' },
  { name: '完赛人数', value: 600, color: '#475569' },
  { name: '入围决赛', value: 150, color: '#94a3b8' },
  { name: '最终获奖', value: 50, color: '#bef264' }, // The Alert color
];

export const TruthSlide: React.FC = () => {
  return (
    <Section className="bg-void flex-col md:flex-row gap-12">
      <div className="w-full md:w-1/3 space-y-6 z-10">
        <div className="inline-block px-3 py-1 bg-danger/20 text-danger text-xs font-mono border border-danger/50">
          WARNING: REALITY CHECK
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-black text-white">
          绝大多数人<br />
          只是<span className="text-gray-600">分母</span>
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed font-serif">
          大学比赛不是做题。没有标准答案，只有<span className="text-white border-b border-alert">幸存者偏差</span>。
          盲目内卷只会让你成为那 95% 的陪跑者。
        </p>
      </div>

      <div className="w-full md:w-1/2 h-[400px] bg-slate-900/30 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={DATA} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              tick={{ fill: '#e2e8f0', fontFamily: '"Noto Serif SC"', fontSize: 14 }}
              width={80}
            />
            <Tooltip 
              cursor={{fill: 'transparent'}}
              contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', color: '#fff' }}
              itemStyle={{ color: '#bef264' }}
            />
            <Bar dataKey="value" barSize={32} radius={[0, 4, 4, 0]}>
              {DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="text-right mt-2 text-xs font-mono text-gray-500">
          SOURCE: ACADEMIC_STATS_2024
        </div>
      </div>
    </Section>
  );
};