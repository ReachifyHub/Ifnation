import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

export const ParkBench: React.FC = () => {
  const { FLOOR_Y, CHAIR_SEAT_Y } = LOCATIONS.park;

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6C8EB5" />
          <stop offset="60%" stopColor="#D6A984" />
          <stop offset="100%" stopColor="#F2CE96" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={700} fill="url(#pk-sky)" />
      {/* Distant brick alley buildings */}
      <rect x={0} y={240} width={480} height={460} fill="#7D5248" stroke={INK} strokeWidth={3} />
      <rect x={1440} y={220} width={480} height={480} fill="#6E4E46" stroke={INK} strokeWidth={3} />
      {/* Autumn trees */}
      {[340, 960, 1520].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, 720)`}>
          <rect x={-16} y={-230} width={32} height={230} fill="#5C4435" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-275} r={96} fill={i === 1 ? '#C78042' : '#7E8F50'} stroke={INK} strokeWidth={3} />
          <circle cx={-68} cy={-235} r={62} fill={i === 1 ? '#A86234' : '#657840'} stroke={INK} strokeWidth={3} />
          <circle cx={68} cy={-240} r={58} fill={i === 1 ? '#D9944A' : '#8FA15E'} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* Park walkway & grass */}
      <rect x={0} y={700} width={1920} height={100} fill="#596E47" />
      <rect x={0} y={785} width={1920} height={295} fill="#A39A8E" />
      {/* Park bench backrest & seat (behind seated characters!) */}
      <g transform="translate(560, 0)">
        <rect x={0} y={CHAIR_SEAT_Y - 125} width={800} height={105} rx={10} fill="#7E573B" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={CHAIR_SEAT_Y - 72} x2={800} y2={CHAIR_SEAT_Y - 72} stroke="#593B26" strokeWidth={5} />
        <rect x={-14} y={CHAIR_SEAT_Y - 12} width={828} height={32} rx={8} fill="#8C6242" stroke={INK} strokeWidth={4} />
        <rect x={44} y={CHAIR_SEAT_Y + 20} width={22} height={FLOOR_Y - CHAIR_SEAT_Y - 20} fill="#2A2F38" stroke={INK} strokeWidth={3} />
        <rect x={734} y={CHAIR_SEAT_Y + 20} width={22} height={FLOOR_Y - CHAIR_SEAT_Y - 20} fill="#2A2F38" stroke={INK} strokeWidth={3} />
      </g>
    </svg>
  );
};
