import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export type InsertVariant =
  | 'dimes_banana'
  | 'napkin_slide'
  | 'tip_twenty'
  | 'phone_paid'
  | 'stained_napkin_pen'
  | 'basket_set_down'
  | 'mic_unplug'
  | 'clean_napkin_fries';

interface HandInsert2DProps {
  variant: InsertVariant;
  localProgress: number;
}

const INK = '#1A1C22';

/**
 * Crisp 5-finger 2D vector macro close-up insert shots for every physical hand verb.
 */
export const HandInsert2D: React.FC<HandInsert2DProps> = ({ variant, localProgress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = Math.max(0, Math.min(1, localProgress));

  const renderHand = (x: number, y: number, rot = 0, skin = '#1A1D24', sleeve = '#4A5A70') => (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {/* Sleeve cuff */}
      <rect x={-190} y={-46} width={170} height={92} rx={18} fill={sleeve} stroke={INK} strokeWidth={4} />
      {/* Palm */}
      <rect x={-35} y={-42} width={118} height={84} rx={30} fill={skin} stroke={INK} strokeWidth={3.5} />
      {/* 5 articulated vector fingers */}
      <rect x={54} y={-40} width={78} height={20} rx={10} fill={skin} stroke={INK} strokeWidth={3} />
      <rect x={68} y={-18} width={88} height={20} rx={10} fill={skin} stroke={INK} strokeWidth={3} />
      <rect x={62} y={4} width={80} height={19} rx={9.5} fill={skin} stroke={INK} strokeWidth={3} />
      <rect x={44} y={24} width={64} height={18} rx={9} fill={skin} stroke={INK} strokeWidth={3} />
      <rect x={8} y={-64} width={54} height={22} rx={11} transform="rotate(-24 8 -64)" fill={skin} stroke={INK} strokeWidth={3} />
    </g>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#252930' }}>
      <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8E96A3" />
            <stop offset="50%" stopColor="#6E7682" />
            <stop offset="100%" stopColor="#585F6B" />
          </linearGradient>
          <linearGradient id="formica" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5E4534" />
            <stop offset="100%" stopColor="#3B2B20" />
          </linearGradient>
          <radialGradient id="topPool" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FFE1AA" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#080B12" stopOpacity={0.45} />
          </radialGradient>
        </defs>

        {variant === 'dimes_banana' && (
          <g>
            {/* Brushed steel counter & tray */}
            <rect x={0} y={0} width={1920} height={1080} fill="url(#steel)" />
            <rect x={280} y={210} width={1360} height={620} rx={36} fill="#9EA6B2" stroke={INK} strokeWidth={5} />
            {/* One slightly bruised yellow banana */}
            <path d="M 1030 290 Q 1290 420 1320 690 Q 1200 680 1090 540 Q 980 410 990 310 Z" fill="#E3C144" stroke={INK} strokeWidth={4.5} />
            <path d="M 1010 302 L 990 278 L 1015 274 L 1028 296 Z" fill="#5D4B2C" stroke={INK} strokeWidth={3} />
            <ellipse cx={1160} cy={490} rx={22} ry={10} fill="#7A5B2C" opacity={0.35} />
            {/* Coin pile + sliding dime */}
            {[
              [490, 440], [548, 492], [608, 446], [516, 560], [648, 534], [712, 476],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={32} fill="#D1D5DC" stroke={INK} strokeWidth={3.5} />
                <circle cx={cx} cy={cy} r={22} fill="none" stroke="#8C939E" strokeWidth={2.5} />
              </g>
            ))}
            {/* Active dime pushed into line */}
            <g transform={`translate(${interpolate(p, [0, 1], [590, 815])}, ${interpolate(p, [0, 1], [625, 515])})`}>
              <circle cx={0} cy={0} r={34} fill="#E4E7EC" stroke={INK} strokeWidth={3.5} />
              <circle cx={-8} cy={-8} r={9} fill="#FFFFFF" opacity={0.5} />
            </g>
            {renderHand(interpolate(p, [0, 1], [410, 635]), interpolate(p, [0, 1], [645, 535]), -12, '#1A1D24', '#7C9478')}
          </g>
        )}

        {variant === 'napkin_slide' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#steel)" />
            {/* Dimes resting on right */}
            {[1220, 1295, 1365].map((cx, i) => (
              <circle key={i} cx={cx} cy={430 + i * 38} r={30} fill="#D5D9E0" stroke={INK} strokeWidth={3.2} />
            ))}
            {/* Crisp white folded napkin sliding right */}
            <g transform={`translate(${interpolate(p, [0, 1], [440, 960])}, 520) rotate(${interpolate(p, [0, 1], [-8, 3])})`}>
              <rect x={-165} y={-115} width={330} height={230} rx={8} fill="#FAF8F2" stroke={INK} strokeWidth={4} />
              <line x1={-165} y1={0} x2={165} y2={0} stroke="#D5CFC3" strokeWidth={3} strokeDasharray="8 6" />
            </g>
            {renderHand(interpolate(p, [0, 1], [230, 740]), 545, 2, '#181B22', '#4A5A70')}
          </g>
        )}

        {variant === 'tip_twenty' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#formica)" />
            {/* Tip saucer & ceramic mug */}
            <ellipse cx={1160} cy={520} rx={170} ry={110} fill="#EFECE4" stroke={INK} strokeWidth={4.5} />
            <ellipse cx={1160} cy={510} rx={110} ry={66} fill="#D8D2C5" stroke={INK} strokeWidth={3} />
            {/* Crisp $20 bill sliding underneath saucer */}
            <g transform={`translate(${interpolate(p, [0, 1], [620, 965])}, 545) rotate(-5)`}>
              <rect x={-160} y={-74} width={320} height={148} rx={6} fill="#8FB184" stroke={INK} strokeWidth={4} />
              <rect x={-142} y={-56} width={284} height={112} fill="none" stroke="#536E4B" strokeWidth={3} />
              <circle cx={0} cy={0} r={34} fill="#77996C" stroke="#536E4B" strokeWidth={2.5} />
              <text x={0} y={13} textAnchor="middle" fill="#233320" fontSize={36} fontWeight={800} fontFamily="Inter, sans-serif">$20</text>
            </g>
            {renderHand(interpolate(p, [0, 1], [370, 710]), 565, -4, '#181B22', '#4A5A70')}
          </g>
        )}

        {variant === 'phone_paid' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#2A2622" />
            {/* Phone chassis */}
            <rect x={710} y={120} width={500} height={820} rx={52} fill="#14171E" stroke="#3B404C" strokeWidth={6} />
            <rect x={740} y={165} width={440} height={725} rx={30} fill="#F4F6FA" />
            {/* Screen UI */}
            <text x={960} y={265} textAnchor="middle" fill="#1E2430" fontSize={34} fontWeight={700} fontFamily="Inter, sans-serif">Utility Bill</text>
            <text x={960} y={332} textAnchor="middle" fill="#4A5568" fontSize={54} fontWeight={800} fontFamily="Inter, sans-serif">$118.40</text>
            <rect x={795} y={420} width={330} height={94} rx={47} fill={p > 0.45 ? '#2D8A57' : '#2563EB'} stroke={INK} strokeWidth={3} />
            <text x={960} y={480} textAnchor="middle" fill="#FFFFFF" fontSize={34} fontWeight={700} fontFamily="Inter, sans-serif">
              {p > 0.45 ? 'Paid ✓' : 'Pay Utility Bill'}
            </text>
            {renderHand(interpolate(p, [0, 0.45, 1], [1160, 1020, 1060]), interpolate(p, [0, 0.45, 1], [670, 505, 560]), -165, '#181B22', '#4A5A70')}
          </g>
        )}

        {variant === 'stained_napkin_pen' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#181D27" />
            {/* Crumpled coffee-stained napkin */}
            <g transform="translate(960, 500) rotate(-3)">
              <rect x={-320} y={-250} width={640} height={500} rx={12} fill="#E6DFCF" stroke={INK} strokeWidth={4.5} />
              {/* Coffee ring stains */}
              <circle cx={195} cy={-135} r={86} fill="none" stroke="#8C6239" strokeWidth={12} opacity={0.45} />
              <circle cx={-205} cy={145} r={62} fill="none" stroke="#8C6239" strokeWidth={9} opacity={0.34} />
              {/* Scrawled rankings (subtle abstract marks + circled line) */}
              <g fill="#2A2D36" fontFamily="monospace" fontSize={32} fontWeight={700} opacity={0.85}>
                <text x={-230} y={-110}>1. D.K.   $412,000</text>
                <text x={-230} y={-40}>2. M.R.   $88,400</text>
                <text x={-230} y={30}>3. J.T.   $19,200</text>
                <text x={-230} y={108}>4. MAYA   $6.12</text>
              </g>
              <line x1={-240} y1={-48} x2={160} y2={-48} stroke="#2A2D36" strokeWidth={4} />
              <ellipse cx={-35} cy={98} rx={220} ry={40} fill="none" stroke="#7A2A2A" strokeWidth={4.5} />
            </g>
            {/* Hand with ballpoint pen hovering / twitching */}
            <g transform={`translate(${1150 + Math.sin(t * 6) * 8}, ${420 + Math.cos(t * 5) * 6}) rotate(-28)`}>
              <rect x={-210} y={-10} width={220} height={20} rx={6} fill="#1E232B" stroke={INK} strokeWidth={3} />
              <polygon points="-210,-10 -246,0 -210,10" fill="#B8C0CC" stroke={INK} strokeWidth={2.5} />
              {renderHand(65, 10, 0, '#181B22', '#4A5A70')}
            </g>
          </g>
        )}

        {variant === 'basket_set_down' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#formica)" />
            <g transform={`translate(960, ${interpolate(p, [0, 0.7, 1], [370, 510, 510])})`}>
              {/* Red plastic diner basket */}
              <polygon points="-220,-65 220,-65 185,95 -185,95" fill="#C93B3B" stroke={INK} strokeWidth={5} />
              <rect x={-165} y={-50} width={330} height={115} rx={12} fill="#FAF5EB" stroke={INK} strokeWidth={2.5} />
              {/* Crinkle-cut fries */}
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x={-140 + i * 24} y={-88 + (i % 3) * 14} width={22} height={92} rx={6} transform={`rotate(${(i % 2 === 0 ? -1 : 1) * (4 + i)})`} fill="#E8BE52" stroke={INK} strokeWidth={2.8} />
              ))}
            </g>
            {renderHand(interpolate(p, [0, 1], [1340, 1460]), interpolate(p, [0, 0.7, 1], [405, 505, 535]), -172, '#181B22', '#3A5B82')}
          </g>
        )}

        {variant === 'mic_unplug' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#141C2E" />
            {/* Slate hoodie chest & transmitter pack */}
            <rect x={420} y={80} width={1080} height={920} rx={80} fill="#4A5A70" stroke={INK} strokeWidth={5} />
            <rect x={780} y={320} width={360} height={420} rx={26} fill="#1B1F27" stroke={INK} strokeWidth={5} />
            {/* Jack socket */}
            <circle cx={960} cy={320} r={24} fill="#5C6472" stroke={INK} strokeWidth={4} />
            <circle cx={960} cy={320} r={11} fill="#080A0E" />
            {/* Audio plug & wire pulling cleanly up/loose */}
            <g transform={`translate(960, ${interpolate(p, [0, 0.4, 1], [312, 165, 210])})`}>
              <rect x={-14} y={-10} width={28} height={58} rx={4} fill="#B8C0CC" stroke={INK} strokeWidth={3} />
              <rect x={-20} y={-78} width={40} height={70} rx={8} fill="#14161B" stroke={INK} strokeWidth={3.5} />
              <path d="M 0 -78 Q 60 -190 190 -240" fill="none" stroke="#14161B" strokeWidth={12} strokeLinecap="round" />
            </g>
            {renderHand(interpolate(p, [0, 0.4, 1], [1140, 1140, 1190]), interpolate(p, [0, 0.4, 1], [270, 130, 175]), 180, '#181B22', '#4A5A70')}
          </g>
        )}

        {variant === 'clean_napkin_fries' && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#formica)" />
            {/* Two identical red baskets of fries */}
            {[450, 1470].map((bx, idx) => (
              <g key={idx} transform={`translate(${bx}, 480)`}>
                <polygon points="-195,-65 195,-65 162,88 -162,88" fill="#C93B3B" stroke={INK} strokeWidth={4.5} />
                <rect x={-146} y={-48} width={292} height={105} rx={10} fill="#FAF5EB" stroke={INK} strokeWidth={2.5} />
                {Array.from({ length: 10 }).map((_, i) => (
                  <rect key={i} x={-118 + i * 24} y={-80 + (i % 3) * 14} width={21} height={86} rx={6} fill="#E8BE52" stroke={INK} strokeWidth={2.6} />
                ))}
              </g>
            ))}
            {/* One crisp, blank, unfolded white napkin centered between them */}
            <rect x={785} y={330} width={350} height={310} rx={6} fill="#FCFBF7" stroke={INK} strokeWidth={4} />
            <line x1={960} y1={330} x2={960} y2={640} stroke="#EAE4D8" strokeWidth={2.5} />
            <line x1={785} y1={485} x2={1135} y2={485} stroke="#EAE4D8" strokeWidth={2.5} />
          </g>
        )}

        <rect x={0} y={0} width={1920} height={1080} fill="url(#topPool)" pointerEvents="none" />
      </svg>
    </AbsoluteFill>
  );
};
