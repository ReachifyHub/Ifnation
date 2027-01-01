import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS } from '../data/cues';
import { CAPTION_SAFE_BOTTOM_PCT } from '../data/dimensions';

/**
 * Clean bottom safe-band captions ONLY.
 * Strictly non-overlapping [startSec, endSec) lookup guarantees zero stuck cues.
 */
export const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeCaption = CAPTIONS.find((c) => t >= c.startSec && t < c.endSec) ?? null;
  if (!activeCaption) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: '8%',
        right: '8%',
        bottom: `${CAPTION_SAFE_BOTTOM_PCT}%`,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 13, 20, 0.72)',
          backdropFilter: 'blur(6px)',
          borderRadius: 12,
          padding: '10px 24px',
          maxWidth: '78%',
          textAlign: 'center',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 6px 24px rgba(0,0,0,0.38)',
        }}
      >
        <span
          style={{
            color: '#F6F7FB',
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.24,
            fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif',
            letterSpacing: '-0.01em',
          }}
        >
          {activeCaption.text}
        </span>
      </div>
    </div>
  );
};
