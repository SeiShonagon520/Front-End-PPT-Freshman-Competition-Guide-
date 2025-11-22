import React from 'react';
import { Section } from '../Section';
import { Laptop, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const HardwareSlide: React.FC = () => {
  return (
    <Section className="bg-void">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-serif font-bold text-white">硬件避坑指南</h2>
        <p className="font-mono text-gray-500 mt-2">HARDWARE_SELECTION_GUIDE</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
        {/* The Trap */}
        <div className="flex-1 border border-danger/30 bg-danger/5 p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 bg-danger text-black font-bold px-3 py-1 font-mono text-xs">
            WARNING: TRAP
          </div>
          <div className="flex items-center gap-4 mb-6 text-danger">
            <AlertTriangle size={32} />
            <h3 className="text-2xl font-serif font-bold">冤大头配置</h3>
          </div>
          
          <div className="space-y-4 font-mono text-gray-400">
            <div className="flex justify-between border-b border-danger/20 pb-2">
              <span>Device:</span>
              <span className="text-white">顶配 MacBook Pro</span>
            </div>
            <div className="flex justify-between border-b border-danger/20 pb-2">
              <span>Price:</span>
              <span className="text-danger">¥ 20,000+</span>
            </div>
            <div className="flex justify-between border-b border-danger/20 pb-2">
              <span>Usage:</span>
              <span className="text-white">爱奇艺 & 盖泡面</span>
            </div>
          </div>

          <p className="mt-6 text-sm text-danger/80 italic">
            "差生文具多。你不需要 64GB 内存来写 Hello World。"
          </p>
        </div>

        {/* The Geek Choice */}
        <div className="flex-1 border border-tech/30 bg-tech/5 p-8 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-tech text-black font-bold px-3 py-1 font-mono text-xs">
            RECOMMENDED
          </div>
          <div className="flex items-center gap-4 mb-6 text-tech">
            <Cpu size={32} />
            <h3 className="text-2xl font-serif font-bold">极客配置</h3>
          </div>
          
          <div className="space-y-4 font-mono text-gray-400">
            <div className="flex justify-between border-b border-tech/20 pb-2">
              <span>Device:</span>
              <span className="text-white">二手 ThinkPad + Linux</span>
            </div>
            <div className="flex justify-between border-b border-tech/20 pb-2">
              <span>Price:</span>
              <span className="text-tech">¥ 3,500</span>
            </div>
            <div className="flex justify-between border-b border-tech/20 pb-2">
              <span>Usage:</span>
              <span className="text-white">Docker, Server, Hacking</span>
            </div>
          </div>

          <p className="mt-6 text-sm text-tech/80 italic">
            "工具只是载体，代码才是灵魂。省下的钱去买书和显卡。"
          </p>
        </div>
      </div>
    </Section>
  );
};