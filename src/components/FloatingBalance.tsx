import React from 'react';

interface FloatingBalanceProps {
  x: number;
  y: number;
  amount: string;
  tone?: 'neutral' | 'gold' | 'low';
  opacity?: number;
  scale?: number;
  blink?: number;
  blurPx?: number;
  fontSize?: number;
}

/**
 * Crisp, understated off-white tabular numerals hovering cleanly above a head.
 * Zero boxes, zero pulsing borders (per continuity guide).
 */
export const FloatingBalance: React.FC<FloatingBalanceProps> = ({
  x,
  y,
  amount,
  tone = 'neutral',
  opacity = 1,
  scale = 1,
  blink = 1,
  blurPx = 0,
  fontSize = 38,
}) => {
  const color =
    tone === 'gold'
      ? '#F7DE9C'
      : tone === 'low'
        ? '#E39A9A'
        : '#F4F6FA';

  const shadowColor =
    tone === 'gold'
      ? 'rgba(255, 210, 120, 0.35)'
      : tone === 'low'
        ? 'rgba(214, 92, 92, 0.28)'
        : 'rgba(10, 14, 24, 0.72)';

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={Math.max(0, Math.min(1, opacity * blink))}
      style={{ filter: blurPx > 0.1 ? `blur(${blurPx}px)` : undefined }}
    >
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fill={color}
        fontSize={fontSize}
        fontWeight={700}
        fontFamily="Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
        style={{
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.02em',
          filter: `drop-shadow(0 2px 6px ${shadowColor}) drop-shadow(0 1px 2px rgba(0,0,0,0.85))`,
        }}
      >
        {amount}
      </text>
    </g>
  );
};
