import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

interface CameraState {
  cameraX?: number;
  cameraY?: number;
  cameraZoom?: number;
  handheld?: number;
  rotateDeg?: number;
  children: React.ReactNode;
}

interface PlaneProps {
  depth: number;
  blurPx?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const CameraContext = React.createContext<{
  x: number;
  y: number;
  zoom: number;
  rot: number;
}>({ x: 0, y: 0, zoom: 1, rot: 0 });

/**
 * Pure 2.5D multi-plane virtual camera using CSS transforms and per-layer blur.
 * Strictly zero WebGL / Three.js.
 */
export const MultiPlaneCamera: React.FC<CameraState> = ({
  cameraX = 0,
  cameraY = 0,
  cameraZoom = 1,
  handheld = 0,
  rotateDeg = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hx = handheld ? Math.sin(t * 2.1) * 3.2 * handheld + Math.cos(t * 3.7) * 1.4 * handheld : 0;
  const hy = handheld ? Math.cos(t * 1.8) * 2.4 * handheld + Math.sin(t * 4.3) * 1.1 * handheld : 0;
  const hr = handheld ? Math.sin(t * 1.5) * 0.16 * handheld : 0;

  return (
    <CameraContext.Provider
      value={{
        x: cameraX + hx,
        y: cameraY + hy,
        zoom: cameraZoom,
        rot: rotateDeg + hr,
      }}
    >
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#12151C' }}>
        {children}
      </AbsoluteFill>
    </CameraContext.Provider>
  );
};

export const DepthPlane: React.FC<PlaneProps> = ({ depth, blurPx = 0, children, style }) => {
  const cam = React.useContext(CameraContext);
  const tx = -cam.x * depth;
  const ty = -cam.y * depth;
  const sc = 1 + (cam.zoom - 1) * depth;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${cam.rot * Math.min(1, depth)}deg)`,
        transformOrigin: '50% 50%',
        filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
