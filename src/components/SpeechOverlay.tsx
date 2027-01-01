import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface SpeechOverlayProps {
  text: string;
  x: number;
  y: number;
  tailSide?: 'left' | 'right' | 'bottom';
  startSec: number;
  endSec: number;
}

/**
 * Clean spoken-quote speech bubble placed in empty negative space
 * (never over faces, props, or the bottom caption band).
 */
export const SpeechOverlay: React.FC<SpeechOverlayProps> = ({
  text,
  x,
  y,
  tailSide = 'bottom',
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const progress = Math.min(1, (t - startSec) / 0.14);
  const scale = 0.88 + progress * 0.12;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -100%) scale(${scale})`,
        transformOrigin: '50% 100%',
        opacity: progress,
        pointerEvents: 'none',
        zIndex: 32,
      }}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: '#FAF9F5',
          color: '#171A21',
          border: '3px solid #1A1C22',
          borderRadius: 22,
          padding: '12px 22px',
          fontSize: 28,
          fontWeight: 700,
          fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
        }}
      >
        {text}
        <div
          style={{
            position: 'absolute',
            bottom: -12,
            left: tailSide === 'left' ? 32 : tailSide === 'right' ? 'calc(100% - 46px)' : 'calc(50% - 9px)',
            width: 18,
            height: 18,
            backgroundColor: '#FAF9F5',
            borderRight: '3px solid #1A1C22',
            borderBottom: '3px solid #1A1C22',
            transform: 'rotate(45deg)',
          }}
        />
      </div>
    </div>
  );
};
