import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

export const ApartmentHallway: React.FC = () => {
  const { FLOOR_Y } = LOCATIONS.hallway;

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      {/* Aged corridor walls */}
      <rect x={0} y={0} width={1920} height={FLOOR_Y} fill="#6F6659" />
      <rect x={0} y={560} width={1920} height={FLOOR_Y - 560} fill="#574F45" />
      <rect x={0} y={550} width={1920} height={16} fill="#3F3831" />
      {/* Baseboard */}
      <rect x={0} y={FLOOR_Y - 28} width={1920} height={28} fill="#322C26" />
      {/* Hanging warm hall bulb */}
      <line x1={960} y1={0} x2={960} y2={155} stroke="#1B1D24" strokeWidth={5} />
      <path d="M 905 168 Q 960 118 1015 168 Z" fill="#3B3A38" stroke={INK} strokeWidth={3} />
      <circle cx={960} cy={180} r={20} fill="#FFE3A3" />
      {/* Run-down apartment door */}
      <g transform="translate(1090, 270)">
        <rect x={-16} y={-16} width={292} height={FLOOR_Y - 254} fill="#3B332C" stroke={INK} strokeWidth={4} />
        <rect x={0} y={0} width={260} height={FLOOR_Y - 270} fill="#5E4638" stroke={INK} strokeWidth={4} />
        <rect x={34} y={42} width={192} height={190} rx={4} fill="none" stroke="#3F2F26" strokeWidth={4} />
        <rect x={34} y={272} width={192} height={210} rx={4} fill="none" stroke="#3F2F26" strokeWidth={4} />
        <circle cx={34} cy={312} r={12} fill="#C9A858" stroke={INK} strokeWidth={2.5} />
        <text x={130} y={145} textAnchor="middle" fill="#D4C29E" fontSize={36} fontWeight={800} fontFamily="Inter, sans-serif">4B</text>
      </g>
      {/* Worn hallway runner floor */}
      <rect x={0} y={FLOOR_Y} width={1920} height={220} fill="#463E36" />
      <rect x={0} y={FLOOR_Y + 35} width={1920} height={105} fill="#6F3F38" opacity={0.75} />
    </svg>
  );
};
