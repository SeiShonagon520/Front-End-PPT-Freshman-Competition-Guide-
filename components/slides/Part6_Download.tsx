import React from 'react';
import { Section } from '../Section';
import { QrCode } from 'lucide-react';

export const DownloadSlide: React.FC = () => {
  return (
    <Section className="bg-void perspective-1000">
      <style>
        {`
          @keyframes spin {
            from { transform: rotateX(0deg) rotateY(0deg); }
            to { transform: rotateX(360deg) rotateY(360deg); }
          }
          .cube-scene {
            perspective: 1000px;
          }
          .cube {
            width: 200px;
            height: 200px;
            position: relative;
            transform-style: preserve-3d;
            animation: spin 20s infinite linear;
          }
          .cube-face {
            position: absolute;
            width: 200px;
            height: 200px;
            background: rgba(6, 182, 212, 0.1);
            border: 2px solid #06b6d4;
            display: flex;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(4px);
          }
          .face-front  { transform: rotateY(0deg) translateZ(100px); }
          .face-back   { transform: rotateY(180deg) translateZ(100px); }
          .face-right  { transform: rotateY(90deg) translateZ(100px); }
          .face-left   { transform: rotateY(-90deg) translateZ(100px); }
          .face-top    { transform: rotateX(90deg) translateZ(100px); }
          .face-bottom { transform: rotateX(-90deg) translateZ(100px); }
        `}
      </style>

      <div className="flex flex-col items-center gap-12">
        <div className="cube-scene">
          <div className="cube">
            <div className="cube-face face-front"><QrCode size={100} className="text-tech" /></div>
            <div className="cube-face face-back"><QrCode size={100} className="text-strategy" /></div>
            <div className="cube-face face-right"><QrCode size={100} className="text-alert" /></div>
            <div className="cube-face face-left"><QrCode size={100} className="text-tech" /></div>
            <div className="cube-face face-top"><QrCode size={100} className="text-strategy" /></div>
            <div className="cube-face face-bottom"><QrCode size={100} className="text-alert" /></div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-3xl font-serif font-bold text-white">
            获取装备包
          </h2>
          <p className="text-gray-400 font-mono text-sm">
            SCAN_QR_CODE_TO_DOWNLOAD_ASSETS
          </p>
          <div className="flex flex-col gap-2 text-sm text-gray-500 font-serif">
            <span>包含：本场逐字稿 (PDF)</span>
            <span>包含：常用软件学生版安装包 (Zip)</span>
            <span>包含：大一新生必读书单 (Notion)</span>
          </div>
        </div>

        <div className="mt-12 text-xs text-gray-700 font-mono">
          END_OF_TRANSMISSION // GOOD_LUCK
        </div>
      </div>
    </Section>
  );
};