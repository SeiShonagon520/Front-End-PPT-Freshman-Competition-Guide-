import React from 'react';
import { RoleDetailSlide } from './Part2_RoleDetail';
import { Trello, Target, Presentation } from 'lucide-react';

export const PMSlide: React.FC = () => {
  return (
    <RoleDetailSlide
      title="产品流"
      subtitle="The Visionary"
      description="评委不需要听到'代码很难写'，他们想听'这个东西能解决什么痛点'。你是团队的翻译官，连接技术与商业。"
      quote="核心竞争力：逻辑。把一个烂点子包装成独角兽。"
      colorClass="text-strategy"
      icon={<Target size={64} className="text-strategy" />}
      stack={[
        { name: 'Axure/Figma', level: 'PROTOTYPE' },
        { name: 'Xmind', level: 'LOGIC_MAP' },
        { name: 'Keynote/PPT', level: 'PITCH_DECK' },
        { name: 'User Story', level: 'METHODOLOGY' },
      ]}
    />
  );
};