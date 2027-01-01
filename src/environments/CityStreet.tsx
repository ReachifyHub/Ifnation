import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface CityStreetProps {
  mood?: 'golden' | 'overcast' | 'boutique';
}

export const CityStreet: React.FC<CityStreetProps> = ({ mood = 'golden' }) => {
  const { FLOOR_Y } = LOCATIONS.sidewalk;
  const skyTop = mood === 'overcast' ? '#58697E' : '#6A9BC9';
  const skyBot = mood === 'overcast' ? '#9AAAB9' : '#F2CFA0';

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`st-sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x={0} y={0} width={1920} height={640} fill={`url(#st-sky-${mood})`} />

      {/* Brownstone & storefront facades */}
      {[
        { x: 0, w: 390, h: 520, c: '#8D584A' },
        { x: 390, w: 420, h: 570, c: '#74675D' },
        { x: 810, w: 380, h: 500, c: '#546473' },
        { x: 1190, w: 370, h: 555, c: '#946C51' },
        { x: 1560, w: 360, h: 515, c: '#655A64' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={655 - b.h} width={b.w} height={b.h} fill={b.c} stroke={INK} strokeWidth={3} />
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={b.x + 42 + col * 112}
                y={655 - b.h + 52 + row * 124}
                width={68}
                height={90}
                rx={4}
                fill={mood === 'overcast' ? '#495A6E' : '#C9DCEB'}
                stroke={INK}
                strokeWidth={2.5}
              />
            ))
          )}
        </g>
      ))}

      {/* Storefront awnings / Boutique window */}
      {mood === 'boutique' ? (
        <g transform="translate(560, 390)">
          <rect x={0} y={0} width={800} height={310} rx={8} fill="#D5DEE8" stroke={INK} strokeWidth={5} />
          <rect x={24} y={24} width={752} height={262} fill="#252B36" />
          {/* Display podium + gold watch + bag */}
          <rect x={210} y={175} width={110} height={110} fill="#E6E1D6" stroke={INK} strokeWidth={3} />
          <circle cx={265} cy={145} r={22} fill="#E8BE4D" stroke={INK} strokeWidth={3} />
          <rect x={470} y={155} width={120} height={130} fill="#E6E1D6" stroke={INK} strokeWidth={3} />
          <rect x={498} y={96} width={64} height={58} rx={8} fill="#7B3E44" stroke={INK} strokeWidth={3} />
          {/* Subtle diegetic plaque */}
          <rect x={140} y={-52} width={520} height={42} rx={6} fill="#1B202B" stroke="#E0C38A" strokeWidth={2} />
          <text x={400} y={-24} textAnchor="middle" fill="#F5EBD4" fontSize={19} fontWeight={600} fontFamily="Inter, sans-serif">
            Conspicuous Consumption — Thorstein Veblen, 1899
          </text>
        </g>
      ) : (
        <g>
          <polygon points="90,510 510,510 540,565 60,565" fill="#9E3B3B" stroke={INK} strokeWidth={3} />
          <rect x={105} y={565} width={390} height={130} fill="#2E3745" stroke={INK} strokeWidth={3} />
          <rect x={140} y={585} width={150} height={85} fill="#E6C68A" opacity={0.65} stroke={INK} strokeWidth={2} />
        </g>
      )}

      {/* Plane trees */}
      {[1240, 1680].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, 725)`}>
          <rect x={-14} y={-195} width={28} height={195} fill="#5C4435" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-235} r={88} fill={mood === 'overcast' ? '#495D52' : '#5E8550'} stroke={INK} strokeWidth={3} />
          <circle cx={-54} cy={-205} r={58} fill={mood === 'overcast' ? '#3F5247' : '#4E7342'} stroke={INK} strokeWidth={3} />
          <circle cx={58} cy={-210} r={54} fill={mood === 'overcast' ? '#51665A' : '#6A9459'} stroke={INK} strokeWidth={3} />
        </g>
      ))}

      {/* Streetlamp */}
      <g transform="translate(860, 725)">
        <rect x={-7} y={-340} width={14} height={340} fill="#2B313C" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={0} cy={-345} rx={36} ry={14} fill="#FFE9B5" stroke={INK} strokeWidth={2.5} />
      </g>

      {/* Sidewalk + curb + asphalt crosswalk */}
      <rect x={0} y={705} width={1920} height={210} fill={mood === 'overcast' ? '#6D7682' : '#A9A299'} />
      <line x1={0} y1={FLOOR_Y + 55} x2={1920} y2={FLOOR_Y + 55} stroke="#4D535C" strokeWidth={8} />
      <rect x={0} y={915} width={1920} height={165} fill="#363B44" />
      {mood === 'overcast' &&
        [180, 440, 700, 960, 1220, 1480].map((cx, i) => (
          <rect key={i} x={cx} y={945} width={160} height={26} fill="#CFD4DC" opacity={0.55} />
        ))}
    </svg>
  );
};
