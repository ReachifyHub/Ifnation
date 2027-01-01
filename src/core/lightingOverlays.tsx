import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export type LightingMood =
  | 'airport_cool'
  | 'airport_warm_counter'
  | 'day_golden'
  | 'hallway_amber'
  | 'diner_warm_night'
  | 'kitchen_afternoon'
  | 'kitchen_dark_pendant'
  | 'studio_bright'
  | 'overcast_cold'
  | 'valet_night'
  | 'arena_blue'
  | 'crimson_tally';

interface CinemaLightingProps {
  mood: LightingMood;
  vignetteStrength?: number;
  lightX?: number;
  lightY?: number;
  showBeam?: boolean;
  showGrain?: boolean;
  idSuffix?: string;
}

const MOOD_WASH: Record<LightingMood, { color: string; opacity: number; poolColor: string; poolOpacity: number; vig: number }> = {
  airport_cool: { color: '#D3E1F2', opacity: 0.16, poolColor: '#FFF0D6', poolOpacity: 0.22, vig: 0.30 },
  airport_warm_counter: { color: '#EBD7BF', opacity: 0.14, poolColor: '#FFD691', poolOpacity: 0.34, vig: 0.36 },
  day_golden: { color: '#FFE6BE', opacity: 0.14, poolColor: '#FFF3D0', poolOpacity: 0.26, vig: 0.26 },
  hallway_amber: { color: '#5A4A3D', opacity: 0.26, poolColor: '#FFD180', poolOpacity: 0.32, vig: 0.50 },
  diner_warm_night: { color: '#17223B', opacity: 0.34, poolColor: '#FFCE84', poolOpacity: 0.38, vig: 0.56 },
  kitchen_afternoon: { color: '#F0CF9B', opacity: 0.18, poolColor: '#FFE5AD', poolOpacity: 0.30, vig: 0.32 },
  kitchen_dark_pendant: { color: '#0E172B', opacity: 0.62, poolColor: '#FFD28A', poolOpacity: 0.42, vig: 0.68 },
  studio_bright: { color: '#D9E8FF', opacity: 0.10, poolColor: '#FFFFFF', poolOpacity: 0.24, vig: 0.28 },
  overcast_cold: { color: '#6E829C', opacity: 0.28, poolColor: '#CBDDF2', poolOpacity: 0.16, vig: 0.44 },
  valet_night: { color: '#111A30', opacity: 0.52, poolColor: '#FFB66E', poolOpacity: 0.34, vig: 0.62 },
  arena_blue: { color: '#0B1633', opacity: 0.48, poolColor: '#B8D8FF', poolOpacity: 0.36, vig: 0.62 },
  crimson_tally: { color: '#180B12', opacity: 0.62, poolColor: '#FF3645', poolOpacity: 0.40, vig: 0.72 },
};

export const CinemaLighting: React.FC<CinemaLightingProps> = ({
  mood,
  vignetteStrength,
  lightX = 960,
  lightY = 260,
  showBeam = true,
  showGrain = true,
  idSuffix = 'main',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cfg = MOOD_WASH[mood];
  const vig = vignetteStrength ?? cfg.vig;
  const flicker = mood === 'diner_warm_night' || mood === 'kitchen_dark_pendant' ? 1 + Math.sin(t * 7.5) * 0.035 : 1;

  const poolId = `pool-${mood}-${idSuffix}`;
  const vigId = `vig-${mood}-${idSuffix}`;
  const grainId = `grain-${mood}-${idSuffix}`;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Ambient multiply wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: cfg.color,
          opacity: cfg.opacity,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Motivated practical light cone & soft pool */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          mixBlendMode: 'screen',
          opacity: flicker,
        }}
      >
        <defs>
          <radialGradient id={poolId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={cfg.poolColor} stopOpacity={cfg.poolOpacity} />
            <stop offset="55%" stopColor={cfg.poolColor} stopOpacity={cfg.poolOpacity * 0.35} />
            <stop offset="100%" stopColor={cfg.poolColor} stopOpacity={0} />
          </radialGradient>
        </defs>

        {showBeam && (
          <polygon
            points={`${lightX - 90},${Math.max(0, lightY - 260)} ${lightX + 90},${Math.max(0, lightY - 260)} ${lightX + 440},920 ${lightX - 440},920`}
            fill={cfg.poolColor}
            opacity={cfg.poolOpacity * 0.36}
          />
        )}

        <ellipse cx={lightX} cy={lightY + 260} rx={520} ry={340} fill={`url(#${poolId})`} />

        {mood === 'kitchen_afternoon' && (
          <polygon points="150,0 520,0 1120,1080 620,1080" fill="#FFE6B0" opacity={0.14} />
        )}
        {mood === 'airport_cool' && (
          <polygon points="1180,0 1560,0 1920,760 1320,1080" fill="#DDEEFF" opacity={0.10} />
        )}
      </svg>

      {/* Radial vignette */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <defs>
          <radialGradient id={vigId} cx="50%" cy="46%" r="65%">
            <stop offset="48%" stopColor="#080B12" stopOpacity={0} />
            <stop offset="100%" stopColor="#05070D" stopOpacity={vig} />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill={`url(#${vigId})`} />
      </svg>

      {/* Ultra-subtle deterministic film grain to eliminate gradient banding */}
      {showGrain && (
        <svg
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.032,
            mixBlendMode: 'overlay',
          }}
        >
          <filter id={grainId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves={2}
              seed={Math.floor(frame / 2) % 97}
            />
          </filter>
          <rect x={0} y={0} width={1920} height={1080} filter={`url(#${grainId})`} />
        </svg>
      )}
    </AbsoluteFill>
  );
};
