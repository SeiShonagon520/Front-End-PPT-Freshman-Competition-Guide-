import React from 'react';
import { RoleDetailSlide } from './Part2_RoleDetail';
import { Palette, Eye, Layers } from 'lucide-react';

export const DesignerSlide: React.FC = () => {
  return (
    <RoleDetailSlide
      title="设计流"
      subtitle="The Artist"
      description="在残酷的答辩现场，评委只会给你的项目3分钟。如果界面丑，这3分钟就是垃圾时间。颜值即正义，交互即体验。"
      quote="核心竞争力：审美。控制用户的眼球，你就控制了分数。"
      colorClass="text-alert"
      icon={<Palette size={64} className="text-alert" />}
      stack={[
        { name: 'Figma', level: 'UI_DESIGN' },
        { name: 'Blender', level: '3D_ASSETS' },
        { name: 'After Effects', level: 'MOTION' },
        { name: 'Color Theory', level: 'FUNDAMENTAL' },
      ]}
    />
  );
};