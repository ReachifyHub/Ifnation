import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface AirportProps {
  variant?: 'kiosk' | 'fruit_stand' | 'concourse_wide';
}

export const AirportTerminal: React.FC<AirportProps> = ({ variant = 'kiosk' }) => {
  const { FLOOR_Y, COUNTER_TOP_Y } = LOCATIONS.airport;

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6F8FAF" />
          <stop offset="55%" stopColor="#A9BED2" />
          <stop offset="100%" stopColor="#E4D2BA" />
        </linearGradient>
        <linearGradient id="ap-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3E4959" />
          <stop offset="100%" stopColor="#2C3542" />
        </linearGradient>
        <linearGradient id="ap-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9AA4B2" />
          <stop offset="100%" stopColor="#727C8A" />
        </linearGradient>
      </defs>

      {/* Ceiling & recessed fluorescent strips */}
      <rect x={0} y={0} width={1920} height={190} fill="#2A3240" />
      {[200, 620, 1040, 1460].map((lx, i) => (
        <rect key={i} x={lx} y={76} width={260} height={22} rx={8} fill="#E9F2FF" stroke={INK} strokeWidth={2} opacity={0.88} />
      ))}

      {/* Large glass curtain wall windows showing dusk runway + plane tail & wing */}
      <rect x={0} y={180} width={1920} height={470} fill="url(#ap-sky)" />
      {/* Distant tarmac */}
      <rect x={0} y={530} width={1920} height={120} fill="#5C6470" />
      <line x1={0} y1={590} x2={1920} y2={590} stroke="#D6C47E" strokeWidth={5} strokeDasharray="44 36" opacity={0.65} />
      {/* Parked airliner outside window */}
      <g transform="translate(1280, 492)">
        <ellipse cx={160} cy={14} rx={210} ry={28} fill="#E4E9F0" stroke={INK} strokeWidth={3} />
        <polygon points="290,0 380,-92 415,-92 365,6" fill="#2D4B7A" stroke={INK} strokeWidth={3} />
        <polygon points="75,18 -40,48 160,36" fill="#B6C0CD" stroke={INK} strokeWidth={2.5} />
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={i} cx={60 + i * 24} cy={8} r={4} fill="#364254" />
        ))}
      </g>
      {/* Window mullions */}
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 320 - 8} y={175} width={16} height={475} fill="#252C38" />
      ))}
      <rect x={0} y={420} width={1920} height={12} fill="#252C38" />

      {/* Backlit Departure Board */}
      <g transform="translate(120, 225)">
        <rect x={0} y={0} width={480} height={210} rx={10} fill="#141B26" stroke="#3F4B5E" strokeWidth={4} />
        <rect x={18} y={18} width={180} height={22} rx={4} fill="#E8B949" />
        <text x={28} y={35} fill="#141B26" fontSize={16} fontWeight={800} fontFamily="Inter, sans-serif">DEPARTURES</text>
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(18, ${58 + row * 35})`}>
            <rect x={0} y={0} width={88} height={18} rx={3} fill="#31415C" />
            <rect x={102} y={0} width={210} height={18} rx={3} fill="#253247" />
            <rect x={328} y={0} width={116} height={18} rx={3} fill={row === 1 ? '#C75858' : '#3C8C62'} />
          </g>
        ))}
      </g>

      {/* Hanging Gate B12 sign */}
      <g transform="translate(880, 150)">
        <line x1={80} y1={-150} x2={80} y2={0} stroke="#1B212C" strokeWidth={6} />
        <line x1={220} y1={-150} x2={220} y2={0} stroke="#1B212C" strokeWidth={6} />
        <rect x={0} y={0} width={300} height={66} rx={10} fill="#1E2C45" stroke="#53688A" strokeWidth={3} />
        <text x={150} y={44} textAnchor="middle" fill="#F2F6FC" fontSize={30} fontWeight={800} fontFamily="Inter, sans-serif">GATE B12</text>
      </g>

      {/* Polished terrazzo floor */}
      <rect x={0} y={645} width={1920} height={435} fill="url(#ap-floor)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={960 + (i - 5.5) * 140} y1={645} x2={960 + (i - 5.5) * 340} y2={1080} stroke="#5F6978" strokeWidth={2} opacity={0.35} />
      ))}

      {/* Linked terminal gate seating (left background) */}
      {variant === 'concourse_wide' && (
        <g transform="translate(120, 695)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 98}, 0)`}>
              <rect x={0} y={0} width={82} height={74} rx={10} fill="#33435C" stroke={INK} strokeWidth={2.5} />
              <rect x={0} y={68} width={82} height={16} rx={5} fill="#253145" stroke={INK} strokeWidth={2} />
            </g>
          ))}
        </g>
      )}

      {/* Retractable belt stanchions */}
      <g>
        {[460, 740, 1020].map((sx, i) => (
          <g key={i} transform={`translate(${sx}, ${FLOOR_Y - 125})`}>
            <rect x={-7} y={0} width={14} height={125} fill="#4E5663" stroke={INK} strokeWidth={2} />
            <rect x={-26} y={118} width={52} height={12} rx={5} fill="#333944" stroke={INK} strokeWidth={2} />
          </g>
        ))}
        <path d={`M 460 ${FLOOR_Y - 108} Q 600 ${FLOOR_Y - 94} 740 ${FLOOR_Y - 108} Q 880 ${FLOOR_Y - 94} 1020 ${FLOOR_Y - 108}`} fill="none" stroke="#223554" strokeWidth={12} />
      </g>

      {/* Pretzel Kiosk with sneeze guard */}
      {variant === 'kiosk' && (
        <g transform={`translate(1150, ${COUNTER_TOP_Y - 10})`}>
          <rect x={0} y={12} width={580} height={240} rx={8} fill="#7B4F33" stroke={INK} strokeWidth={3.5} />
          <rect x={-16} y={0} width={612} height={24} rx={6} fill="#C6CCD4" stroke={INK} strokeWidth={3} />
          {/* Warm glass display case */}
          <rect x={28} y={-118} width={310} height={118} rx={10} fill="#FFE9BD" opacity={0.42} stroke={INK} strokeWidth={3} />
          {/* Twisted pretzels inside case */}
          {[78, 152, 226, 290].map((px, i) => (
            <g key={i} transform={`translate(${px}, -42)`}>
              <ellipse cx={0} cy={0} rx={24} ry={18} fill="#A36836" stroke={INK} strokeWidth={2.5} />
              <circle cx={-8} cy={-2} r={5} fill="#D9B684" />
              <circle cx={8} cy={-2} r={5} fill="#D9B684" />
            </g>
          ))}
          {/* Register */}
          <rect x={390} y={-76} width={112} height={76} rx={6} fill="#2A303B" stroke={INK} strokeWidth={3} />
          <rect x={402} y={-64} width={88} height={36} rx={3} fill="#70A8C8" />
        </g>
      )}

      {/* Adjacent Fruit Stand counter */}
      {variant === 'fruit_stand' && (
        <g transform={`translate(1060, ${COUNTER_TOP_Y - 10})`}>
          <rect x={0} y={12} width={620} height={240} rx={8} fill="#6F5338" stroke={INK} strokeWidth={3.5} />
          <rect x={-18} y={0} width={656} height={24} rx={6} fill="#A8B0BC" stroke={INK} strokeWidth={3} />
          {/* Wicker banana basket */}
          <rect x={48} y={-72} width={190} height={72} rx={10} fill="#B88E56" stroke={INK} strokeWidth={3} />
          <path d="M 88 -64 Q 145 -106 188 -58" fill="none" stroke="#E8C645" strokeWidth={18} strokeLinecap="round" />
          <path d="M 102 -54 Q 158 -92 204 -46" fill="none" stroke="#DFB835" strokeWidth={16} strokeLinecap="round" />
          {/* Brushed steel coin tray */}
          <rect x={310} y={-10} width={130} height={14} rx={4} fill="#D0D5DC" stroke={INK} strokeWidth={2.5} />
          {/* Register */}
          <rect x={475} y={-76} width={105} height={76} rx={6} fill="#2A303B" stroke={INK} strokeWidth={3} />
        </g>
      )}

      {/* Rolling Suitcase prop */}
      <g transform={`translate(215, ${FLOOR_Y - 108})`}>
        <line x1={38} y1={-60} x2={38} y2={0} stroke="#232833" strokeWidth={6} />
        <line x1={22} y1={-60} x2={54} y2={-60} stroke="#232833" strokeWidth={6} strokeLinecap="round" />
        <rect x={0} y={0} width={76} height={96} rx={10} fill="#365A7D" stroke={INK} strokeWidth={3} />
        <circle cx={14} cy={102} r={8} fill="#1A1C22" />
        <circle cx={62} cy={102} r={8} fill="#1A1C22" />
      </g>
    </svg>
  );
};
