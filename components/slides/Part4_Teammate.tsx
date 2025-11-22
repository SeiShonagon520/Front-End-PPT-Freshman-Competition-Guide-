import React, { useState } from 'react';
import { Section } from '../Section';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export const TeammateSlide: React.FC = () => {
  const [stats, setStats] = useState({
    tech: 80,
    reliability: 50,
    sanity: 50
  });

  const data = [
    { subject: '技术力 (Tech)', A: stats.tech, fullMark: 100 },
    { subject: '靠谱度 (Reliability)', A: stats.reliability, fullMark: 100 },
    { subject: '情绪稳定 (Sanity)', A: stats.sanity, fullMark: 100 },
  ];

  const isDanger = stats.sanity < 40 || stats.reliability < 40;
  const isGod = stats.tech > 90 && stats.sanity > 80 && stats.reliability > 80;

  return (
    <Section className="bg-void flex-col md:flex-row gap-8">
      {/* Left: Controls */}
      <div className="w-full md:w-1/3 space-y-8">
        <div>
          <h2 className="text-4xl font-serif font-bold text-white mb-2">队友雷达</h2>
          <p className="text-gray-400 font-serif">
            找队友原则：<br/>
            <span className="text-alert font-bold">情绪稳定 {'>'} 技术大牛</span>
          </p>
        </div>

        <div className="space-y-6 bg-slate-900/50 p-6 border border-slate-800 rounded-lg">
          <div>
            <label className="flex justify-between text-xs font-mono text-tech mb-2">
              <span>TECH_SKILL</span>
              <span>{stats.tech}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={stats.tech} 
              onChange={(e) => setStats({...stats, tech: parseInt(e.target.value)})}
              className="w-full accent-tech h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between text-xs font-mono text-strategy mb-2">
              <span>RELIABILITY</span>
              <span>{stats.reliability}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={stats.reliability}
              onChange={(e) => setStats({...stats, reliability: parseInt(e.target.value)})}
              className="w-full accent-strategy h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between text-xs font-mono text-alert mb-2">
              <span>SANITY</span>
              <span>{stats.sanity}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={stats.sanity}
              onChange={(e) => setStats({...stats, sanity: parseInt(e.target.value)})}
              className="w-full accent-alert h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div className={`p-4 border-l-4 ${isDanger ? 'border-danger bg-danger/10 text-danger' : 'border-tech bg-tech/10 text-tech'} transition-colors`}>
          <p className="font-mono font-bold">
            {isDanger ? "WARNING: TEAM COLLAPSE IMMINENT" : isGod ? "LEGENDARY TEAM DETECTED" : "STATUS: STABLE"}
          </p>
          <p className="text-sm mt-1 opacity-80 font-serif">
            {isDanger ? "一旦情绪崩溃，再强的技术也是炸弹。" : "一个情绪稳定的普通人 > 易怒的天才。"}
          </p>
        </div>
      </div>

      {/* Right: Chart */}
      <div className="w-full md:w-1/2 h-[400px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Teammate"
              dataKey="A"
              stroke={isDanger ? '#ef4444' : '#06b6d4'}
              strokeWidth={3}
              fill={isDanger ? '#ef4444' : '#06b6d4'}
              fillOpacity={0.3}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Section>
  );
};