import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface TVStudioProps {
  variant?: 'corridor' | 'talk_show' | 'news_montage';
}

export const TVStudioSet: React.FC<TVStudioProps> = ({ variant = 'talk_show' }) => {
  const { FLOOR_Y, TABLE_TOP_Y } = LOCATIONS.studio;

  if (variant === 'corridor') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={1080} fill="#232936" />
        {/* Blinding white backlit doorway to morning TV stage */}
        <rect x={680} y={180} width={560} height={680} rx={8} fill="#F4F8FF" stroke={INK} strokeWidth={6} />
        <polygon points="680,180 0,0 0,1080 680,860" fill="#181C26" />
        <polygon points="1240,180 1920,0 1920,1080 1240,860" fill="#181C26" />
        <rect x={820} y={108} width={280} height={46} rx={8} fill="#C63B3B" stroke={INK} strokeWidth={3} />
        <text x={960} y={140} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily="Inter, sans-serif">ON AIR</text>
      </svg>
    );
  }

  if (variant === 'news_montage') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={1080} fill="#364252" />
        {/* Broadsheet newspapers reading "THE LEDGER" */}
        {[
          { x: 560, y: 450, r: -9 },
          { x: 1220, y: 490, r: 7 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`}>
            <rect x={-260} y={-310} width={520} height={620} rx={6} fill="#EAE5D9" stroke={INK} strokeWidth={5} />
            <text x={0} y={-225} textAnchor="middle" fill="#181A20" fontSize={52} fontWeight={900} fontFamily="Georgia, serif">The Ledger</text>
            <line x1={-220} y1={-200} x2={220} y2={-200} stroke="#181A20" strokeWidth={4} />
            <rect x={-195} y={-165} width={390} height={220} fill="#465264" stroke={INK} strokeWidth={3} />
            {/* Silhouette portrait */}
            <circle cx={0} cy={-78} r={46} fill="#14161B" />
            <rect x={-52} y={-24} width={104} height={78} rx={24} fill="#4A5A70" />
            <rect x={-195} y={88} width={180} height={14} fill="#8D887D" />
            <rect x={-195} y={118} width={390} height={14} fill="#8D887D" />
            <rect x={-195} y={148} width={340} height={14} fill="#8D887D" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="tv-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E3C6E" />
          <stop offset="100%" stopColor="#102140" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={FLOOR_Y} fill="url(#tv-bg)" />
      {/* Studio light panels */}
      {[120, 1520].map((x, i) => (
        <rect key={i} x={x} y={140} width={280} height={280} rx={12} fill="#E6F2FF" opacity={0.22} stroke="#8BB8E8" strokeWidth={4} />
      ))}
      {/* Live monitor behind Charity Founder showing private jet */}
      <g transform="translate(650, 175)">
        <rect x={0} y={0} width={620} height={310} rx={14} fill="#182235" stroke="#536C96" strokeWidth={6} />
        <rect x={22} y={22} width={576} height={266} fill="#6CA0D6" />
        {/* Private jet graphic */}
        <path d="M 140 175 L 440 135 L 495 148 L 410 182 L 175 198 Z" fill="#F2F5FA" stroke={INK} strokeWidth={3} />
        <polygon points="380,142 440,78 468,82 435,138" fill="#1F365B" stroke={INK} strokeWidth={3} />
        <rect x={44} y={40} width={96} height={38} rx={6} fill="#D93B3B" />
        <text x={92} y={67} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily="Inter, sans-serif">LIVE</text>
      </g>
      {/* Glossy studio floor */}
      <rect x={0} y={FLOOR_Y - 120} width={1920} height={340} fill="#192842" />
      <rect x={0} y={FLOOR_Y - 120} width={1920} height={8} fill="#72A4DB" opacity={0.45} />
      {/* Curved morning-show desk */}
      <rect x={520} y={TABLE_TOP_Y + 40} width={880} height={195} rx={26} fill="#2A426A" stroke="#7AA4D6" strokeWidth={4} />
      <rect x={495} y={TABLE_TOP_Y + 26} width={930} height={26} rx={10} fill="#DCE8F5" stroke={INK} strokeWidth={3} />
    </svg>
  );
};
