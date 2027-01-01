import React from 'react';
import { clamp, easeOutExpo } from '../../utils/math';

export interface MagneticSnapFXProps {
  /** Exact target box inside LXV window coordinates */
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  /** Frames elapsed since magnetic snap frame (0 = exact snap moment) */
  localFrame: number;
}

/**
 * Crisp AE magnetic alignment lock-in highlight:
 * - Full-span hairline alignment guides along all 4 edges
 * - Luminous corner brackets + expanding slot border pulse
 */
export const MagneticSnapFX: React.FC<MagneticSnapFXProps> = ({
  x,
  y,
  width,
  height,
  color,
  localFrame,
}) => {
  if (localFrame < -4 || localFrame > 16) {
    return null;
  }

  // Subtle approach guide 4 frames before snap, intense lock-in flash at 0..14
  const preGuide = localFrame < 0 ? (localFrame + 4) / 4 : 0;
  const postP = localFrame >= 0 ? clamp(localFrame / 14, 0, 1) : 0;
  const postFade = localFrame >= 0 ? Math.max(0, 1 - easeOutExpo(postP)) : 0;

  const guideOpacity = localFrame < 0 ? preGuide * 0.38 : postFade * 0.78;
  const flashOpacity = localFrame >= 0 ? Math.max(0, 1 - localFrame / 9) : 0;
  const expand = localFrame >= 0 ? easeOutExpo(postP) * 16 : 0;
  const bracket = 18;

  return (
    <svg
      width={1280}
      height={720}
      viewBox="0 0 1280 720"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 60,
      }}
    >
      {/* Full-length magnetic hairline alignment guides */}
      <g stroke={color} strokeWidth={1.2} strokeDasharray="5 5" strokeOpacity={guideOpacity}>
        <line x1={x} y1={-400} x2={x} y2={1180} />
        <line x1={x + width} y1={-400} x2={x + width} y2={1180} />
        <line x1={-400} y1={y} x2={1740} y2={y} />
        <line x1={-400} y1={y + height} x2={1740} y2={y + height} />
      </g>

      {/* Luminous slot surface flash on exact snap */}
      {flashOpacity > 0.01 && (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={14}
          fill={color}
          fillOpacity={0.18 * flashOpacity}
          stroke="#FFFFFF"
          strokeWidth={2.4 * flashOpacity}
          strokeOpacity={0.9 * flashOpacity}
        />
      )}

      {/* Expanding outer resonance border */}
      {localFrame >= 0 && postFade > 0.01 && (
        <rect
          x={x - expand}
          y={y - expand}
          width={width + expand * 2}
          height={height + expand * 2}
          rx={16 + expand * 0.4}
          fill="none"
          stroke={color}
          strokeWidth={2.2 * postFade}
          strokeOpacity={0.85 * postFade}
        />
      )}

      {/* Precision Corner Brackets */}
      <g
        stroke="#FFFFFF"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeOpacity={Math.max(guideOpacity, flashOpacity)}
        fill="none"
      >
        <path d={`M ${x} ${y + bracket} L ${x} ${y} L ${x + bracket} ${y}`} />
        <path d={`M ${x + width - bracket} ${y} L ${x + width} ${y} L ${x + width} ${y + bracket}`} />
        <path d={`M ${x} ${y + height - bracket} L ${x} ${y + height} L ${x + bracket} ${y + height}`} />
        <path
          d={`M ${x + width - bracket} ${y + height} L ${x + width} ${y + height} L ${x + width} ${
            y + height - bracket
          }`}
        />
      </g>
    </svg>
  );
};
