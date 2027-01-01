import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface KitchenSetProps {
  mood?: 'afternoon' | 'dark_night' | 'trash_bin';
}

export const KitchenSet: React.FC<KitchenSetProps> = ({ mood = 'afternoon' }) => {
  const { FLOOR_Y, TABLE_TOP_Y, TABLE_LEFT_X, TABLE_RIGHT_X } = LOCATIONS.kitchen;
  const isDark = mood === 'dark_night';

  if (mood === 'trash_bin') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={820} fill="#312C29" />
        <rect x={0} y={820} width={1920} height={260} fill="#25211E" />
        {/* Under-sink cabinet backdrop */}
        <rect x={220} y={0} width={1480} height={260} fill="#463E38" stroke={INK} strokeWidth={4} />
        {/* Stainless kitchen trash bin */}
        <rect x={760} y={470} width={400} height={410} rx={22} fill="#7B828D" stroke={INK} strokeWidth={5} />
        <rect x={740} y={445} width={440} height={36} rx={12} fill="#5C636E" stroke={INK} strokeWidth={4} />
        <rect x={785} y={480} width={350} height={32} fill="#1E222A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      {/* Wall */}
      <rect x={0} y={0} width={1920} height={FLOOR_Y} fill={isDark ? '#1D2535' : '#D9CCB7'} />
      {/* Baseboard & tiled floor */}
      <rect x={0} y={FLOOR_Y} width={1920} height={220} fill={isDark ? '#181E2B' : '#7A6856'} />
      {/* Cabinets (left) */}
      <rect x={90} y={135} width={340} height={210} rx={6} fill={isDark ? '#273145' : '#8A7057'} stroke={INK} strokeWidth={3.5} />
      <rect x={90} y={530} width={440} height={FLOOR_Y - 530} fill={isDark ? '#212A3C' : '#7E644C'} stroke={INK} strokeWidth={3.5} />
      {/* Tiled backsplash */}
      <rect x={90} y={365} width={440} height={165} fill={isDark ? '#2B364A' : '#CFC6B6'} stroke={INK} strokeWidth={2.5} />
      {/* Window with lace curtains */}
      <rect x={760} y={155} width={420} height={280} rx={8} fill={isDark ? '#121C30' : '#B7D4EB'} stroke={INK} strokeWidth={5} />
      <line x1={970} y1={155} x2={970} y2={435} stroke={INK} strokeWidth={5} />
      <path d="M 760 155 Q 815 295 760 435" fill="#F2EDE3" opacity={isDark ? 0.25 : 0.72} />
      <path d="M 1180 155 Q 1125 295 1180 435" fill="#F2EDE3" opacity={isDark ? 0.25 : 0.72} />
      {/* Fridge (right) */}
      <rect x={1480} y={180} width={280} height={FLOOR_Y - 180} rx={14} fill={isDark ? '#2F384A' : '#B9C0C9'} stroke={INK} strokeWidth={4} />
      <line x1={1480} y1={415} x2={1760} y2={415} stroke={INK} strokeWidth={4} />
      {/* Overhead pendant for dark night mood */}
      {isDark && (
        <g>
          <line x1={960} y1={0} x2={960} y2={190} stroke="#11141C" strokeWidth={5} />
          <path d="M 880 232 Q 960 150 1040 232 Z" fill="#2A303C" stroke={INK} strokeWidth={4} />
          <ellipse cx={960} cy={232} rx={72} ry={12} fill="#FFE2A0" />
        </g>
      )}
      {/* Kitchen table */}
      <rect x={TABLE_LEFT_X + 35} y={TABLE_TOP_Y + 24} width={26} height={FLOOR_Y - TABLE_TOP_Y - 24} fill="#4D3A2D" stroke={INK} strokeWidth={3} />
      <rect x={TABLE_RIGHT_X - 61} y={TABLE_TOP_Y + 24} width={26} height={FLOOR_Y - TABLE_TOP_Y - 24} fill="#4D3A2D" stroke={INK} strokeWidth={3} />
      <rect x={TABLE_LEFT_X} y={TABLE_TOP_Y} width={TABLE_RIGHT_X - TABLE_LEFT_X} height={26} rx={6} fill={isDark ? '#42362D' : '#967152'} stroke={INK} strokeWidth={3.5} />
    </svg>
  );
};
