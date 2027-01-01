import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CHARACTERS, type CharacterId } from '../data/characters';
import type { MouthShape } from '../core/useVoiceRMS';

export type CharacterPose =
  | 'stand_idle'
  | 'walk'
  | 'sit_chair'
  | 'reach_hand'
  | 'lean_look_down'
  | 'hold_prop'
  | 'point'
  | 'shrug'
  | 'flex_watch';

export type Expression =
  | 'neutral'
  | 'smile'
  | 'half_smile'
  | 'smirk'
  | 'deadpan'
  | 'frown'
  | 'angry'
  | 'shock'
  | 'tired'
  | 'sad';

interface Character2DProps {
  id: CharacterId;
  x: number;
  /** Y coordinate of feet on floor (for standing/walking) OR hip seat plane (for sit_chair). */
  y: number;
  scale?: number;
  flipX?: boolean;
  pose?: CharacterPose;
  expression?: Expression;
  mouthShape?: MouthShape;
  headTint?: string;
  lookX?: number;
  lookY?: number;
  headTiltDeg?: number;
  walkPhase?: number;
  reachProgress?: number;
  /** Optional prop rendered in front hand */
  heldProp?: 'coffee' | 'card' | 'scissors' | 'keys' | 'phone' | 'mic' | 'clipboard' | 'none';
  /** If true, hides legs below hip for seated behind-table compositions */
  behindTable?: boolean;
  opacity?: number;
  blurPx?: number;
}

const INK = '#1A1C22';
const SW = 2.6;

/**
 * Authentic IFNation-style Pure 2D SVG Character Rig.
 * Uniform #1A1C22 ink outline, glossy black round head with specular arc,
 * zero ears/noses, expressive tracking eyes, full pose library.
 */
export const Character2D: React.FC<Character2DProps> = ({
  id,
  x,
  y,
  scale = 1,
  flipX = false,
  pose = 'stand_idle',
  expression = 'neutral',
  mouthShape = 'rest',
  headTint = '#FFE4B8',
  lookX = 0,
  lookY = 0,
  headTiltDeg = 0,
  walkPhase = 0,
  reachProgress = 0,
  heldProp = 'none',
  behindTable = false,
  opacity = 1,
  blurPx = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const spec = CHARACTERS[id];

  // Micro idle breath & deterministic blink every ~3.2-4.1s
  const blinkPeriod = 3.2 + (id.charCodeAt(0) % 7) * 0.16;
  const blinkCycle = (t + (id.charCodeAt(1) % 5) * 0.7) % blinkPeriod;
  const isBlinking = blinkCycle > blinkPeriod - 0.12;
  const bob = pose === 'walk'
    ? Math.abs(Math.sin(walkPhase)) * -9
    : pose === 'sit_chair'
      ? Math.sin(t * 2.0 + id.length) * 1.5
      : Math.sin(t * 2.2 + id.length) * 2.6;

  const hScale = spec.heightScale * scale;
  const wScale = spec.widthScale * scale;

  // Origin at feet (0, 0) for stand/walk; hip is at y = -132.
  // For sit_chair, caller passes CHAIR_SEAT_Y so hips rest flush at y = 0.
  const hipY = pose === 'sit_chair' ? -12 : -132;
  const torsoTopY = hipY - 128;
  const headCY = torsoTopY - 58 + (pose === 'lean_look_down' ? 10 : 0);
  const autoHeadTilt = pose === 'lean_look_down' ? 14 : headTiltDeg;

  // Leg kinematics
  const stride = pose === 'walk' ? Math.sin(walkPhase) * 28 : 0;
  const liftR = pose === 'walk' ? Math.max(0, -Math.cos(walkPhase)) * 12 : 0;
  const liftL = pose === 'walk' ? Math.max(0, Math.cos(walkPhase)) * 12 : 0;

  // Arm kinematics (back arm, front arm)
  let armLAngle = pose === 'walk' ? -stride * 0.9 : pose === 'shrug' ? -28 : 10;
  let armRAngle = pose === 'walk' ? stride * 0.9 : pose === 'shrug' ? 28 : -10;
  if (pose === 'reach_hand') {
    armRAngle = -52 - reachProgress * 28;
  } else if (pose === 'flex_watch') {
    armRAngle = -108 + Math.sin(t * 5) * 6;
  } else if (pose === 'point') {
    armRAngle = -82;
  } else if (pose === 'hold_prop') {
    armRAngle = -46;
  }

  // Head ID unique per character instance
  const gradId = `head-grad-${id}-${Math.round(x)}-${Math.round(y)}`;

  // Eye pupil clamp
  const px = Math.max(-7, Math.min(7, lookX * 7));
  const py = Math.max(-6, Math.min(6, lookY * 6));

  // Brow offsets based on expression
  const browTilt =
    expression === 'angry' ? 9 : expression === 'sad' || expression === 'tired' ? -7 : expression === 'smirk' ? -3 : 0;
  const browYOff =
    expression === 'shock' ? -9 : expression === 'angry' ? 3 : expression === 'tired' ? 2 : 0;

  const renderMouth = () => {
    const my = headCY + 22;
    if (mouthShape === 'A') {
      return <ellipse cx={8} cy={my + 2} rx={11} ry={9} fill="#F2F4F8" stroke={INK} strokeWidth={1.8} />;
    }
    if (mouthShape === 'O') {
      return <ellipse cx={8} cy={my + 2} rx={7} ry={8} fill="#F2F4F8" stroke={INK} strokeWidth={1.8} />;
    }
    if (mouthShape === 'E') {
      return <rect x={-3} y={my - 2} width={22} height={8} rx={4} fill="#F2F4F8" stroke={INK} strokeWidth={1.8} />;
    }
    if (mouthShape === 'M') {
      return <line x1={-3} y1={my + 2} x2={18} y2={my + 2} stroke="#F2F4F8" strokeWidth={3.2} strokeLinecap="round" />;
    }
    switch (expression) {
      case 'smile':
        return <path d={`M -6 ${my} Q 8 ${my + 12} 22 ${my - 1}`} stroke="#F2F4F8" strokeWidth={3.2} fill="none" strokeLinecap="round" />;
      case 'half_smile':
        return <path d={`M -2 ${my + 2} Q 10 ${my + 7} 20 ${my - 1}`} stroke="#F2F4F8" strokeWidth={3} fill="none" strokeLinecap="round" />;
      case 'smirk':
        return <path d={`M -4 ${my + 3} Q 10 ${my + 5} 21 ${my - 4}`} stroke="#F2F4F8" strokeWidth={3} fill="none" strokeLinecap="round" />;
      case 'frown':
      case 'sad':
        return <path d={`M -5 ${my + 6} Q 8 ${my - 4} 20 ${my + 6}`} stroke="#F2F4F8" strokeWidth={3} fill="none" strokeLinecap="round" />;
      case 'angry':
        return <path d={`M -5 ${my + 6} L 8 ${my + 1} L 20 ${my + 6}`} stroke="#F2F4F8" strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      case 'shock':
        return <ellipse cx={8} cy={my + 3} rx={7} ry={8} fill="none" stroke="#F2F4F8" strokeWidth={3} />;
      case 'tired':
      case 'deadpan':
      default:
        return <line x1={-4} y1={my + 3} x2={18} y2={my + 3} stroke="#F2F4F8" strokeWidth={2.8} strokeLinecap="round" />;
    }
  };

  const renderHair = () => {
    const hc = spec.hairColor;
    switch (spec.hairStyle) {
      case 'gelled_slick':
        return (
          <path
            d={`M -44 ${headCY - 18} Q -28 ${headCY - 62} 24 ${headCY - 56} Q 48 ${headCY - 48} 44 ${headCY - 26} Q 12 ${headCY - 38} -44 ${headCY - 18} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
      case 'elder_bun_tufts':
        return (
          <g>
            <circle cx={-38} cy={headCY - 38} r={19} fill={hc} stroke={INK} strokeWidth={2.2} />
            <path
              d={`M -46 ${headCY - 10} Q -48 ${headCY - 56} 0 ${headCY - 54} Q 44 ${headCY - 52} 46 ${headCY - 16} Q 20 ${headCY - 36} -46 ${headCY - 10} Z`}
              fill={hc}
              stroke={INK}
              strokeWidth={2.2}
            />
          </g>
        );
      case 'high_ponytail':
        return (
          <g>
            <path
              d={`M -34 ${headCY - 36} Q -74 ${headCY - 54} -76 ${headCY - 4} Q -58 ${headCY + 14} -48 ${headCY - 16} Z`}
              fill={hc}
              stroke={INK}
              strokeWidth={2.2}
            />
            <ellipse cx={-34} cy={headCY - 36} rx={8} ry={8} fill="#E0A92D" stroke={INK} strokeWidth={2} />
            <path
              d={`M -46 ${headCY - 10} Q -38 ${headCY - 58} 16 ${headCY - 54} Q 48 ${headCY - 46} 46 ${headCY - 18} Q 4 ${headCY - 38} -46 ${headCY - 10} Z`}
              fill={hc}
              stroke={INK}
              strokeWidth={2.2}
            />
          </g>
        );
      case 'soft_wavy_grey':
        return (
          <path
            d={`M -48 ${headCY - 4} Q -54 ${headCY - 54} 0 ${headCY - 56} Q 52 ${headCY - 54} 48 ${headCY - 6} Q 34 ${headCY - 30} 0 ${headCY - 34} Q -32 ${headCY - 32} -48 ${headCY - 4} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
      case 'sharp_broadcast_bob':
        return (
          <path
            d={`M -50 ${headCY + 18} Q -52 ${headCY - 56} 4 ${headCY - 56} Q 50 ${headCY - 54} 48 ${headCY - 12} Q 24 ${headCY - 34} -36 ${headCY - 28} L -42 ${headCY + 18} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
      case 'tired_bob':
        return (
          <path
            d={`M -48 ${headCY + 12} Q -52 ${headCY - 52} 0 ${headCY - 55} Q 48 ${headCY - 52} 46 ${headCY - 16} Q 18 ${headCY - 34} -40 ${headCY - 20} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
      case 'balding_comb':
        return (
          <path
            d={`M -48 ${headCY - 16} Q -42 ${headCY - 44} -14 ${headCY - 48} M 16 ${headCY - 46} Q 44 ${headCY - 38} 48 ${headCY - 18}`}
            fill="none"
            stroke={hc}
            strokeWidth={8}
            strokeLinecap="round"
          />
        );
      case 'cap_visored':
        return (
          <g>
            <path d={`M -47 ${headCY - 18} Q -44 ${headCY - 60} 0 ${headCY - 60} Q 46 ${headCY - 60} 47 ${headCY - 18} Z`} fill="#243047" stroke={INK} strokeWidth={2.4} />
            <path d={`M 2 ${headCY - 22} L 66 ${headCY - 16} L 54 ${headCY - 8} L -4 ${headCY - 12} Z`} fill="#192233" stroke={INK} strokeWidth={2.2} />
          </g>
        );
      case 'beanie':
        return (
          <g>
            <path d={`M -46 ${headCY - 18} Q -44 ${headCY - 64} 0 ${headCY - 64} Q 46 ${headCY - 64} 46 ${headCY - 18} Z`} fill={hc} stroke={INK} strokeWidth={2.4} />
            <rect x={-48} y={headCY - 26} width={96} height={15} rx={7} fill="#2D3340" stroke={INK} strokeWidth={2.2} />
          </g>
        );
      case 'spiky_crown':
        return (
          <path
            d={`M -42 ${headCY - 20} L -46 ${headCY - 48} L -24 ${headCY - 42} L -10 ${headCY - 64} L 8 ${headCY - 46} L 28 ${headCY - 62} L 38 ${headCY - 40} L 48 ${headCY - 44} L 44 ${headCY - 18} Q 0 ${headCY - 36} -42 ${headCY - 20} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
      case 'slick_part':
      case 'short_swept':
      case 'plain_short':
      default:
        return (
          <path
            d={`M -46 ${headCY - 14} Q -44 ${headCY - 58} 10 ${headCY - 55} Q 48 ${headCY - 48} 45 ${headCY - 18} Q 18 ${headCY - 38} -46 ${headCY - 14} Z`}
            fill={hc}
            stroke={INK}
            strokeWidth={2.2}
          />
        );
    }
  };

  const renderHeldProp = () => {
    if (heldProp === 'none') return null;
    if (heldProp === 'coffee') {
      return (
        <g transform="translate(0, 92)">
          <rect x={-12} y={-22} width={24} height={30} rx={3} fill="#EFE9DE" stroke={INK} strokeWidth={2.2} />
          <rect x={-11} y={-11} width={22} height={11} fill="#A37A54" stroke={INK} strokeWidth={1.6} />
          <rect x={-14} y={-27} width={28} height={6} rx={2} fill="#2A2D35" stroke={INK} strokeWidth={1.8} />
        </g>
      );
    }
    if (heldProp === 'card') {
      return (
        <g transform="translate(0, 92) rotate(-14)">
          <rect x={-22} y={-15} width={44} height={30} rx={3} fill="#F4EDE0" stroke={INK} strokeWidth={2.2} />
          <path d="M -22 -15 L 0 2 L 22 -15" fill="none" stroke="#B7A994" strokeWidth={2} />
        </g>
      );
    }
    if (heldProp === 'mic') {
      return (
        <g transform="translate(4, 86) rotate(22)">
          <rect x={-5} y={-4} width={10} height={38} rx={3} fill="#22252C" stroke={INK} strokeWidth={2} />
          <circle cx={0} cy={-12} r={11} fill="#5C6370" stroke={INK} strokeWidth={2.2} />
        </g>
      );
    }
    if (heldProp === 'clipboard') {
      return (
        <g transform="translate(4, 88) rotate(-10)">
          <rect x={-18} y={-24} width={36} height={46} rx={4} fill="#8B6849" stroke={INK} strokeWidth={2.2} />
          <rect x={-13} y={-18} width={26} height={35} rx={2} fill="#F5F3EE" stroke={INK} strokeWidth={1.4} />
          <rect x={-8} y={-28} width={16} height={8} rx={2} fill="#9BA2AE" stroke={INK} strokeWidth={1.6} />
        </g>
      );
    }
    if (heldProp === 'phone') {
      return (
        <g transform="translate(2, 86)">
          <rect x={-9} y={-16} width={18} height={32} rx={3} fill="#1E222B" stroke={INK} strokeWidth={2} />
          <rect x={-6.5} y={-12} width={13} height={22} rx={1.5} fill="#8ED0FF" />
        </g>
      );
    }
    if (heldProp === 'keys') {
      return (
        <g transform="translate(6, 94)">
          <circle cx={0} cy={0} r={6} fill="none" stroke="#D9B45B" strokeWidth={2.6} />
          <rect x={-3} y={5} width={14} height={8} rx={2} fill="#2B2E36" stroke={INK} strokeWidth={1.6} />
        </g>
      );
    }
    if (heldProp === 'scissors') {
      return (
        <g transform="translate(6, 88) rotate(12)">
          <line x1={-4} y1={-16} x2={6} y2={18} stroke="#B8C0CC" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={4} y1={-16} x2={-6} y2={18} stroke="#96A0B0" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={-6} cy={-16} r={5} fill="none" stroke="#C64B4B" strokeWidth={2.4} />
          <circle cx={6} cy={-16} r={5} fill="none" stroke="#C64B4B" strokeWidth={2.4} />
        </g>
      );
    }
    return null;
  };

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -wScale : wScale}, ${hScale})`}
      opacity={opacity}
      style={{ filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined }}
    >
      {/* Subtle contact shadow strictly on floor plane */}
      {pose !== 'sit_chair' && !behindTable && (
        <ellipse cx={0} cy={2} rx={44} ry={10} fill="#0B0E14" opacity={0.28} />
      )}

      {/* LEGS */}
      {!behindTable && pose === 'sit_chair' && (
        <g>
          {/* Seated thighs forward, knees bent down in front of chair edge */}
          <path d={`M -12 ${hipY} L 42 ${hipY + 4} L 46 168`} fill="none" stroke={spec.pantsColor} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M -12 ${hipY} L 42 ${hipY + 4} L 46 168`} fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" strokeLinejoin="round" opacity={0.28} />
          <path d={`M 8 ${hipY + 2} L 62 ${hipY + 6} L 66 168`} fill="none" stroke={spec.pantsColor} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={34} y={160} width={36} height={15} rx={7} fill={spec.shoeColor} stroke={INK} strokeWidth={2.2} />
          <rect x={54} y={160} width={36} height={15} rx={7} fill={spec.shoeColor} stroke={INK} strokeWidth={2.2} />
        </g>
      )}

      {!behindTable && pose !== 'sit_chair' && (
        <g>
          {/* Back leg */}
          <line x1={-12} y1={hipY} x2={-16 - stride} y2={-8 - liftL} stroke={spec.pantsColor} strokeWidth={20} strokeLinecap="round" />
          <rect x={-30 - stride} y={-14 - liftL} width={36} height={15} rx={7} fill={spec.shoeColor} stroke={INK} strokeWidth={2.2} />
          {/* Front leg */}
          <line x1={12} y1={hipY} x2={16 + stride} y2={-8 - liftR} stroke={spec.pantsColor} strokeWidth={20} strokeLinecap="round" />
          <rect x={2 + stride} y={-14 - liftR} width={36} height={15} rx={7} fill={spec.shoeColor} stroke={INK} strokeWidth={2.2} />
        </g>
      )}

      {/* UPPER BODY (with idle breath bob) */}
      <g transform={`translate(0, ${bob})`}>
        {/* Back arm */}
        <g transform={`translate(-34, ${torsoTopY + 22}) rotate(${armLAngle})`}>
          <line x1={0} y1={0} x2={0} y2={88} stroke={spec.torsoColor} strokeWidth={18} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={88} stroke={INK} strokeWidth={SW} strokeLinecap="round" opacity={0.18} />
          <circle cx={0} cy={92} r={10} fill="#14161B" stroke={INK} strokeWidth={2.2} />
        </g>

        {/* Crossbody tote strap for Cardigan Woman */}
        {spec.accessory === 'crossbody_tote' && (
          <g>
            <rect x={-52} y={hipY - 30} width={36} height={46} rx={5} fill="#C8B99D" stroke={INK} strokeWidth={2.4} />
            <line x1={-28} y1={torsoTopY + 10} x2={-38} y2={hipY - 24} stroke="#8D7A5E" strokeWidth={6} />
          </g>
        )}

        {/* TORSO */}
        <rect
          x={-44}
          y={torsoTopY}
          width={88}
          height={134}
          rx={30}
          fill={spec.torsoColor}
          stroke={INK}
          strokeWidth={SW}
        />

        {/* Garment details */}
        {spec.garmentType === 'hoodie' && (
          <g>
            <path d={`M -26 ${torsoTopY + 2} Q 0 ${torsoTopY + 26} 26 ${torsoTopY + 2}`} fill={spec.torsoAccent} stroke={INK} strokeWidth={2} />
            <line x1={-9} y1={torsoTopY + 18} x2={-9} y2={torsoTopY + 50} stroke="#D5DCE6" strokeWidth={2.8} strokeLinecap="round" />
            <line x1={9} y1={torsoTopY + 18} x2={9} y2={torsoTopY + 50} stroke="#D5DCE6" strokeWidth={2.8} strokeLinecap="round" />
            <path d={`M -26 ${torsoTopY + 86} L 26 ${torsoTopY + 86} L 32 ${torsoTopY + 120} L -32 ${torsoTopY + 120} Z`} fill={spec.torsoAccent} stroke={INK} strokeWidth={2} />
          </g>
        )}
        {(spec.garmentType === 'blazer' || spec.garmentType === 'suit') && (
          <g>
            <polygon points={`-14,${torsoTopY} 14,${torsoTopY} 0,${torsoTopY + 58}`} fill={spec.torsoAccent} stroke={INK} strokeWidth={1.8} />
            <path d={`M -20 ${torsoTopY} L 0 ${torsoTopY + 62} L -18 ${torsoTopY + 72} Z`} fill={spec.torsoColor} stroke={INK} strokeWidth={2} />
            <path d={`M 20 ${torsoTopY} L 0 ${torsoTopY + 62} L 18 ${torsoTopY + 72} Z`} fill={spec.torsoColor} stroke={INK} strokeWidth={2} />
            {spec.accessory === 'lapel_pin' && (
              <circle cx={-18} cy={torsoTopY + 26} r={5} fill="#E6BE5C" stroke={INK} strokeWidth={1.4} />
            )}
          </g>
        )}
        {spec.garmentType === 'cardigan' && (
          <g>
            <rect x={-11} y={torsoTopY + 2} width={22} height={128} fill={spec.torsoAccent} stroke={INK} strokeWidth={1.8} />
            <circle cx={-18} cy={torsoTopY + 38} r={3.5} fill="#465943" />
            <circle cx={-18} cy={torsoTopY + 64} r={3.5} fill="#465943" />
            <circle cx={-18} cy={torsoTopY + 90} r={3.5} fill="#465943" />
          </g>
        )}
        {spec.garmentType === 'denim_jacket' && (
          <g>
            <rect x={-16} y={torsoTopY + 2} width={32} height={128} fill={spec.torsoAccent} stroke={INK} strokeWidth={1.8} />
            <line x1={-16} y1={torsoTopY + 2} x2={-16} y2={torsoTopY + 130} stroke={INK} strokeWidth={2} />
            <line x1={16} y1={torsoTopY + 2} x2={16} y2={torsoTopY + 130} stroke={INK} strokeWidth={2} />
          </g>
        )}
        {spec.garmentType === 'apron' && (
          <g>
            <rect x={-26} y={torsoTopY + 28} width={52} height={102} rx={6} fill={spec.torsoAccent} stroke={INK} strokeWidth={2.2} />
            <rect x={-14} y={torsoTopY + 80} width={28} height={24} rx={3} fill="none" stroke={INK} strokeWidth={1.6} />
          </g>
        )}

        {/* HEAD */}
        <g transform={`rotate(${autoHeadTilt} 0 ${torsoTopY})`}>
          <defs>
            <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#343A46" />
              <stop offset="58%" stopColor="#15181F" />
              <stop offset="100%" stopColor="#090B0E" />
            </radialGradient>
          </defs>

          <circle cx={0} cy={headCY} r={50} fill={`url(#${gradId})`} stroke="#111318" strokeWidth={SW} />

          {/* Baked curved glossy specular highlight arc */}
          <path
            d={`M -34 ${headCY - 22} A 38 38 0 0 1 16 ${headCY - 38}`}
            fill="none"
            stroke={headTint}
            strokeWidth={4.5}
            strokeLinecap="round"
            opacity={0.45}
          />

          {/* Hair / headwear silhouette */}
          {renderHair()}

          {/* Eyes */}
          {!isBlinking ? (
            <g>
              <ellipse cx={-12} cy={headCY - 2} rx={10.5} ry={expression === 'tired' ? 8 : 13} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
              <ellipse cx={22} cy={headCY - 2} rx={10.5} ry={expression === 'tired' ? 8 : 13} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
              <circle cx={-12 + px} cy={headCY - 2 + py} r={5} fill="#0F1116" />
              <circle cx={22 + px} cy={headCY - 2 + py} r={5} fill="#0F1116" />
              <circle cx={-14 + px} cy={headCY - 5 + py} r={1.8} fill="#FFFFFF" opacity={0.9} />
              <circle cx={20 + px} cy={headCY - 5 + py} r={1.8} fill="#FFFFFF" opacity={0.9} />
            </g>
          ) : (
            <g>
              <line x1={-22} y1={headCY - 2} x2={-2} y2={headCY - 2} stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" />
              <line x1={12} y1={headCY - 2} x2={32} y2={headCY - 2} stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" />
            </g>
          )}

          {/* Floating pill brows */}
          <line
            x1={-24}
            y1={headCY - 22 + browYOff - browTilt * 0.4}
            x2={-2}
            y2={headCY - 22 + browYOff + browTilt * 0.6}
            stroke={spec.hairColor === '#C5C8CE' || spec.hairColor === '#A9AEB8' ? '#D6DAE2' : '#ECEFF5'}
            strokeWidth={4.2}
            strokeLinecap="round"
          />
          <line
            x1={12}
            y1={headCY - 22 + browYOff + browTilt * 0.6}
            x2={34}
            y2={headCY - 22 + browYOff - browTilt * 0.4}
            stroke={spec.hairColor === '#C5C8CE' || spec.hairColor === '#A9AEB8' ? '#D6DAE2' : '#ECEFF5'}
            strokeWidth={4.2}
            strokeLinecap="round"
          />

          {/* Glasses */}
          {spec.glasses === 'round_gold' && (
            <g stroke="#D9B65B" strokeWidth={2.8} fill="none">
              <circle cx={-12} cy={headCY - 2} r={14} />
              <circle cx={22} cy={headCY - 2} r={14} />
              <line x1={2} y1={headCY - 2} x2={8} y2={headCY - 2} />
            </g>
          )}
          {spec.glasses === 'rect_low' && (
            <g stroke="#C6CBD4" strokeWidth={2.6} fill="none">
              <rect x={-25} y={headCY - 8} width={25} height={15} rx={3} />
              <rect x={10} y={headCY - 8} width={25} height={15} rx={3} />
              <line x1={0} y1={headCY - 1} x2={10} y2={headCY - 1} />
            </g>
          )}
          {spec.glasses === 'sunglasses' && (
            <g fill="#0D0F14" stroke="#E0A92D" strokeWidth={2.2}>
              <rect x={-25} y={headCY - 12} width={26} height={18} rx={5} />
              <rect x={9} y={headCY - 12} width={26} height={18} rx={5} />
              <line x1={1} y1={headCY - 5} x2={9} y2={headCY - 5} />
            </g>
          )}

          {/* Mouth */}
          {renderMouth()}
        </g>

        {/* Front arm */}
        <g transform={`translate(34, ${torsoTopY + 22}) rotate(${armRAngle})`}>
          <line x1={0} y1={0} x2={0} y2={86} stroke={spec.torsoColor} strokeWidth={18} strokeLinecap="round" />
          {/* Oversized shiny gold watch for Gold Watch Guy */}
          {spec.accessory === 'gold_watch' && (
            <g>
              <rect x={-11} y={62} width={22} height={11} rx={3} fill="#E6BE4E" stroke={INK} strokeWidth={2} />
              <circle cx={0} cy={67} r={7} fill="#F7DC7E" stroke={INK} strokeWidth={1.8} />
            </g>
          )}
          <circle cx={0} cy={90} r={10} fill="#14161B" stroke={INK} strokeWidth={2.2} />
          {renderHeldProp()}
        </g>
      </g>
    </g>
  );
};
