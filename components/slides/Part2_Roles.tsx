import React, { useState } from 'react';
import { Section } from '../Section';
import { Code2, Lightbulb, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';

const ROLES = [
  {
    id: 'coder',
    title: '技术流',
    subtitle: 'THE CODER',
    icon: <Code2 size={48} />,
    desc: '用代码构建世界',
    color: 'bg-tech',
    textColor: 'text-tech'
  },
  {
    id: 'pm',
    title: '产品流',
    subtitle: 'THE PM',
    icon: <Lightbulb size={48} />,
    desc: '用逻辑定义规则',
    color: 'bg-strategy',
    textColor: 'text-strategy'
  },
  {
    id: 'designer',
    title: '设计流',
    subtitle: 'THE DESIGNER',
    icon: <PenTool size={48} />,
    desc: '用审美征服感官',
    color: 'bg-alert',
    textColor: 'text-alert'
  }
];

export const RolesSlide: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <Section className="bg-void">
      <div className="absolute top-8 text-center w-full z-10">
        <h2 className="text-3xl font-serif font-bold text-white">选择你的进化路线</h2>
        <p className="font-mono text-gray-500 text-sm mt-2">SELECT CLASS</p>
      </div>

      <div className="flex flex-col md:flex-row w-full h-[70vh] gap-4 max-w-6xl">
        {ROLES.map((role) => (
          <motion.div
            key={role.id}
            className={`relative overflow-hidden border border-gray-800 bg-slate-900/50 backdrop-blur-sm rounded-lg cursor-crosshair flex flex-col items-center justify-center group transition-colors duration-500`}
            onMouseEnter={() => setHovered(role.id)}
            onMouseLeave={() => setHovered(null)}
            animate={{
              flex: hovered === role.id ? 3 : 1,
              opacity: hovered && hovered !== role.id ? 0.4 : 1
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${role.color}`} />
            
            <div className={`mb-6 transition-transform duration-500 ${hovered === role.id ? 'scale-125' : 'scale-100'} ${role.textColor}`}>
              {role.icon}
            </div>
            
            <h3 className="text-3xl font-serif font-black text-white mb-1 tracking-widest">
              {role.title}
            </h3>
            <p className="font-mono text-xs text-gray-500 tracking-widest mb-4">
              {role.subtitle}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: hovered === role.id ? 1 : 0, y: hovered === role.id ? 0 : 20 }}
              className="absolute bottom-20 text-center px-4"
            >
              <p className={`font-serif italic text-lg ${role.textColor}`}>
                "{role.desc}"
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};