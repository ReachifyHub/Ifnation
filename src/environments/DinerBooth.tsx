import React from 'react';
import { LOCATIONS } from '../data/dimensions';

const INK = '#1A1C22';

interface DinerBoothProps {
  /** 'inside' shows booth interior; 'outside' shows glowing diner framed from wet sidewalk */
  view?: 'inside' | 'outside';
  showCandle?: boolean;
  showTwoBaskets?: boolean;
  showCleanNapkin?: boolean;
}

export const DinerBooth: React.FC<DinerBoothProps> = ({
  view = 'inside',
  showCandle = false,
  showTwoBaskets = false,
  showCleanNapkin = false,
}) => {
  const { TABLE_TOP_Y, TABLE_LEFT_X, TABLE_RIGHT_X, FLOOR_Y } = LOCATIONS.diner;

  if (view === 'outside') {
    return (
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <rect x={0} y={0} width={1920} height={1080} fill="#0F1626" />
        {/* Diner brick facade */}
        <rect x={240} y={130} width={1440} height={700} fill="#31292C" stroke={INK} strokeWidth={5} />
        {/* Glowing diner sign */}
        <rect x={680} y={175} width={560} height={84} rx={12} fill="#8C2F39" stroke="#F0D098" strokeWidth={4} />
        <text x={960} y={232} textAnchor="middle" fill="#FFF0D2" fontSize={44} fontWeight={800} fontFamily="Inter, sans-serif">CORNER DINER</text>
        {/* Warm amber window glowing into dark street */}
        <rect x={420} y={310} width={1080} height={420} rx={10} fill="#2A2018" stroke="#191B22" strokeWidth={10} />
        <rect x={432} y={322} width={1056} height={396} fill="#F2B866" opacity={0.86} />
        {/* Two warm laughing silhouettes inside booth */}
        <g fill="#2E2019">
          <circle cx={780} cy={495} r={44} />
          <rect x={738} y={544} width={84} height={140} rx={26} />
          <circle cx={1140} cy={498} r={44} />
          <rect x={1098} y={546} width={84} height={140} rx={26} />
          <rect x={840} y={605} width={240} height={24} rx={6} />
        </g>
        {/* Window mullions */}
        <line x1={960} y1={310} x2={960} y2={730} stroke="#1D1F26" strokeWidth={12} />
        {/* Wet sidewalk & warm asphalt reflection */}
        <rect x={0} y={830} width={1920} height={250} fill="#1B2230" />
        <rect x={430} y={850} width={1060} height={110} fill="#E6A954" opacity={0.18} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
      {/* Warm paneled diner back wall */}
      <rect x={0} y={0} width={1920} height={FLOOR_Y} fill="#46352C" />
      <rect x={0} y={540} width={1920} height={FLOOR_Y - 540} fill="#362820" />
      {/* Rainy night street glass window */}
      <rect x={280} y={135} width={1360} height={390} rx={12} fill="#1B273D" stroke={INK} strokeWidth={8} />
      {/* Distant cool street lights through window */}
      <circle cx={490} cy={290} r={40} fill="#F2C882" opacity={0.25} />
      <circle cx={1420} cy={265} r={52} fill="#89B4E8" opacity={0.22} />
      <line x1={960} y1={135} x2={960} y2={525} stroke="#23262E" strokeWidth={12} />
      {/* Hanging tungsten pendant lamp */}
      <line x1={960} y1={0} x2={960} y2={155} stroke="#1A1C22" strokeWidth={5} />
      <path d="M 880 195 Q 960 112 1040 195 Z" fill="#C97E42" stroke={INK} strokeWidth={4} />
      <ellipse cx={960} cy={195} rx={78} ry={14} fill="#FFE6B0" />
      {/* Checkered diner floor */}
      <rect x={0} y={FLOOR_Y} width={1920} height={220} fill="#2A2624" />
      {/* Vinyl booth backrests (Layer 2: BEHIND characters!) */}
      <rect x={390} y={485} width={175} height={375} rx={24} fill="#7B2F34" stroke={INK} strokeWidth={4} />
      <rect x={1355} y={485} width={175} height={375} rx={24} fill="#7B2F34" stroke={INK} strokeWidth={4} />

      {/* Table props helper rendered separately above characters when needed, or simple table pedestal here */}
      <rect x={936} y={TABLE_TOP_Y} width={48} height={FLOOR_Y - TABLE_TOP_Y} fill="#464A54" stroke={INK} strokeWidth={3} />
      <rect x={TABLE_LEFT_X} y={TABLE_TOP_Y} width={TABLE_RIGHT_X - TABLE_LEFT_X} height={28} rx={6} fill="#C9BAA2" stroke={INK} strokeWidth={3.5} />

      {showCandle && (
        <g transform={`translate(960, ${TABLE_TOP_Y - 10})`}>
          <rect x={-10} y={-28} width={20} height={32} rx={3} fill="#FAF5E8" stroke={INK} strokeWidth={2} />
          <ellipse cx={0} cy={-38} rx={7} ry={11} fill="#FFC64D" />
        </g>
      )}
      {showTwoBaskets && (
        <>
          {[800, 1120].map((bx, i) => (
            <g key={i} transform={`translate(${bx}, ${TABLE_TOP_Y - 22})`}>
              <polygon points="-58,-12 58,-12 46,24 -46,24" fill="#C93B3B" stroke={INK} strokeWidth={3} />
              <rect x={-38} y={-24} width={12} height={22} rx={3} fill="#E8BE52" stroke={INK} strokeWidth={1.6} />
              <rect x={-18} y={-28} width={12} height={26} rx={3} fill="#E8BE52" stroke={INK} strokeWidth={1.6} />
              <rect x={4} y={-25} width={12} height={22} rx={3} fill="#E8BE52" stroke={INK} strokeWidth={1.6} />
              <rect x={24} y={-22} width={12} height={20} rx={3} fill="#E8BE52" stroke={INK} strokeWidth={1.6} />
            </g>
          ))}
        </>
      )}
      {showCleanNapkin && (
        <rect x={922} y={TABLE_TOP_Y - 8} width={76} height={14} rx={2} fill="#FCFBF7" stroke={INK} strokeWidth={2} />
      )}
    </svg>
  );
};
