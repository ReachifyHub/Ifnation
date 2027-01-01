import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface BroadcastArenaProps {
  variant?: 'stage' | 'exit' | 'tally_macro';
}

export const BroadcastArena: React.FC<BroadcastArenaProps> = ({ variant = 'stage' }) => {
  const { FLOOR_Y } = LOCATIONS.arena;

  if (variant === 'tally_macro') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={1080} fill="#0D0F14" />
        {/* Camera lens barrel */}
        <circle cx={960} cy={540} r={340} fill="#191D26" stroke="#363E4D" strokeWidth={18} />
        <circle cx={960} cy={540} r={240} fill="#0D1017" stroke="#2D3442" strokeWidth={10} />
        <circle cx={960} cy={540} r={145} fill="#101828" stroke="#3F4B61" strokeWidth={6} />
        {/* Intense crimson tally light dot */}
        <circle cx={960} cy={145} r={54} fill="#FF2B3B" opacity={0.35} />
        <circle cx={960} cy={145} r={28} fill="#FF3645" />
        {/* Reflection of tally light inside lens */}
        <circle cx={910} cy={490} r={18} fill="#FF4757" opacity={0.75} />
      </svg>
    );
  }

  if (variant === 'exit') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={1080} fill="#10182B" />
        {/* Heavy fire exit door */}
        <rect x={820} y={240} width={340} height={FLOOR_Y - 240} fill="#2B3445" stroke={INK} strokeWidth={5} />
        <rect x={852} y={530} width={276} height={24} rx={4} fill="#9AA4B2" stroke={INK} strokeWidth={3} />
        {/* Green EXIT sign spill */}
        <rect x={885} y={145} width={210} height={64} rx={8} fill="#28A763" stroke="#D2FFE5" strokeWidth={3} />
        <text x={990} y={190} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={800} fontFamily="Inter, sans-serif">EXIT</text>
        <polygon points="820,0 1300,0 1560,1080 560,1080" fill="#B8D8FF" opacity={0.14} />
        <rect x={0} y={FLOOR_Y} width={1920} height={220} fill="#161D2C" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <rect x={0} y={0} width={1920} height={1080} fill="#0E1730" />
      {/* Cobalt-blue arena trusses & sweeping spotlights */}
      <line x1={0} y1={110} x2={1920} y2={110} stroke="#284A80" strokeWidth={18} />
      <polygon points="240,110 620,1080 120,1080" fill="#A6CEFF" opacity={0.12} />
      <polygon points="1680,110 1800,1080 1300,1080" fill="#A6CEFF" opacity={0.12} />
      <polygon points="960,110 1340,1080 580,1080" fill="#DCEEFF" opacity={0.16} />
      {/* Tiered chanting crowd silhouettes */}
      {[420, 520, 620].map((cy, row) => (
        <g key={row} fill={row === 0 ? '#162442' : row === 1 ? '#1C2D50' : '#243862'}>
          <rect x={0} y={cy} width={1920} height={110} />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={45 + i * 88 + (row % 2) * 32} cy={cy - 18} r={22} />
          ))}
        </g>
      ))}
      <rect x={0} y={760} width={1920} height={320} fill="#182236" />
      <rect x={0} y={760} width={1920} height={10} fill="#6CA3E0" opacity={0.45} />
    </svg>
  );
};
