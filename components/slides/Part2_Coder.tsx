import React from 'react';
import { RoleDetailSlide } from './Part2_RoleDetail';
import { Terminal, FileJson, Cpu } from 'lucide-react';

export const CoderSlide: React.FC = () => {
  return (
    <RoleDetailSlide
      title="技术流"
      subtitle="The Architect"
      description="你的价值不在于写了多少行代码，而在于你能复用多少代码。不要重复造轮子，除非你是为了学习轮子怎么造。"
      quote="核心竞争力：复用。别只看书，去 GitHub 读源码。"
      colorClass="text-tech"
      icon={<Terminal size={64} className="text-tech" />}
      stack={[
        { name: 'Python/C++', level: 'CORE_LANG' },
        { name: 'Git & GitHub', level: 'VERSION_CONTROL' },
        { name: 'Docker', level: 'DEPLOYMENT' },
        { name: 'StackOverflow', level: 'KNOWLEDGE_BASE' },
      ]}
    />
  );
};