import React from 'react';
import { random, useCurrentFrame, useVideoConfig } from 'remotion';

interface Weather2DProps {
  mode: 'rain' | 'dust' | 'steam' | 'bokeh' | 'none';
  intensity?: number;
  steamX?: number;
  steamY?: number;
  color?: string;
}

export const Weather2D: React.FC<Weather2DProps> = ({
  mode,
  intensity = 1,
  steamX = 960,
  steamY = 600,
  color = '#CFE2FF',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (mode === 'none') return null;

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      {mode === 'rain' &&
        Array.from({ length: Math.round(70 * intensity) }).map((_, i) => {
          const speed = 780 + random(`rs-${i}`) * 520;
          const x0 = random(`rx-${i}`) * 2120 - 100;
          const y0 = random(`ry-${i}`) * 1200;
          const y = ((y0 + t * speed) % 1180) - 60;
          const x = x0 - (y * 0.14);
          const len = 22 + random(`rl-${i}`) * 34;
          const op = 0.16 + random(`ro-${i}`) * 0.24;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x - len * 0.14}
              y2={y + len}
              stroke={color}
              strokeWidth={random(`rw-${i}`) > 0.7 ? 2.1 : 1.2}
              strokeLinecap="round"
              opacity={op}
            />
          );
        })}

      {mode === 'dust' &&
        Array.from({ length: Math.round(28 * intensity) }).map((_, i) => {
          const bx = random(`dx-${i}`) * 1920;
          const by = random(`dy-${i}`) * 900;
          const x = bx + Math.sin(t * (0.4 + random(`ds-${i}`) * 0.6) + i) * 32;
          const y = by - ((t * (10 + random(`dv-${i}`) * 14)) % 180) + 90;
          const r = 1.6 + random(`dr-${i}`) * 3.0;
          const op = 0.18 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.9 + i * 1.7));
          return <circle key={i} cx={x} cy={y} r={r} fill="#FFE9B5" opacity={op} />;
        })}

      {mode === 'bokeh' &&
        Array.from({ length: Math.round(14 * intensity) }).map((_, i) => {
          const x = random(`bx-${i}`) * 1920;
          const y = 80 + random(`by-${i}`) * 460 + Math.sin(t * 0.8 + i) * 12;
          const r = 18 + random(`br-${i}`) * 36;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? '#FFD48C' : '#95C2FF'}
              opacity={0.10 + random(`bo-${i}`) * 0.08}
            />
          );
        })}

      {mode === 'steam' &&
        Array.from({ length: 4 }).map((_, i) => {
          const phase = (t * 0.55 + i * 0.25) % 1;
          const baseX = steamX + (i - 1.5) * 26;
          const y1 = steamY - phase * 110;
          const sway = Math.sin(t * 3.2 + i * 1.4) * 12;
          const op = Math.sin(phase * Math.PI) * 0.42;
          return (
            <path
              key={i}
              d={`M ${baseX} ${y1 + 45} Q ${baseX + sway} ${y1 + 22}, ${baseX - sway * 0.6} ${y1}`}
              stroke="#F5F3EE"
              strokeWidth={4.5}
              fill="none"
              strokeLinecap="round"
              opacity={op}
            />
          );
        })}
    </svg>
  );
};
