import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

export const ValetCurb: React.FC = () => {
  const { FLOOR_Y } = LOCATIONS.valet;

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <rect x={0} y={0} width={1920} height={1080} fill="#101524" />
      {/* Club facade & warm awning */}
      <rect x={160} y={140} width={1600} height={600} fill="#23222E" stroke={INK} strokeWidth={4} />
      <polygon points="340,390 1060,390 1120,460 280,460" fill="#7B2632" stroke={INK} strokeWidth={4} />
      <rect x={490} y={460} width={420} height={280} fill="#1A171E" stroke="#E0B66B" strokeWidth={4} />
      {/* Velvet rope stanchions */}
      <line x1={420} y1={720} x2={420} y2={FLOOR_Y - 10} stroke="#D4B055" strokeWidth={8} />
      <line x1={960} y1={720} x2={960} y2={FLOOR_Y - 10} stroke="#D4B055" strokeWidth={8} />
      <path d="M 420 740 Q 690 795 960 740" fill="none" stroke="#9C2A35" strokeWidth={12} />
      {/* Asphalt street & curb */}
      <rect x={0} y={FLOOR_Y - 25} width={1920} height={280} fill="#1F242E" />
      <rect x={0} y={FLOOR_Y - 25} width={1920} height={16} fill="#505868" />
      {/* Flashy sports coupe (right) */}
      <g transform={`translate(1150, ${FLOOR_Y - 115})`}>
        <path d="M 0 92 L 45 40 L 185 10 L 385 12 L 500 50 L 545 92 Z" fill="#C93B3B" stroke={INK} strokeWidth={4} />
        <polygon points="150,42 205,20 355,22 410,46" fill="#25344A" stroke={INK} strokeWidth={3} />
        <circle cx={115} cy={95} r={42} fill="#17191E" stroke="#B6BDC8" strokeWidth={6} />
        <circle cx={435} cy={95} r={42} fill="#17191E" stroke="#B6BDC8" strokeWidth={6} />
        {/* Warm headlight glow */}
        <ellipse cx={16} cy={62} rx={18} ry={10} fill="#FFF0BD" />
      </g>
    </svg>
  );
};
