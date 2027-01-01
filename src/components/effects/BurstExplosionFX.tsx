import React from 'react';
import { random } from 'remotion';
import { TOKENS } from '../../config/tokens';
import { clamp, easeOutExpo } from '../../utils/math';

export interface BurstExplosionFXProps {
  /** Frames elapsed since boomFrame (0 = exact explosion frame 182) */
  localFrame: number;
  cx?: number;
  cy?: number;
}

const PETAL_RAYS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  angleDeg: (i * 360) / 24 + (random(`burst-ray-ang-${i}`) - 0.5) * 9,
  length: 260 + random(`burst-ray-len-${i}`) * 540,
  width: 2.5 + random(`burst-ray-w-${i}`) * 4,
  color: TOKENS.cursorPalette[i % TOKENS.cursorPalette.length],
}));

/**
 * High-energy frame 182 explosion FX:
 * - 3–4 frame RGB chromatic split & flash ring
 * - Radial floral speedlines & shockwave halo expanding 360°
 */
export const BurstExplosionFX: React.FC<BurstExplosionFXProps> = ({
  localFrame,
  cx = 960,
  cy = 540,
}) => {
  if (localFrame < 0 || localFrame > 26) {
    return null;
  }

  const p = clamp(localFrame / 20, 0, 1);
  const eased = easeOutExpo(p);
  const ringRadius = 24 + eased * 820;
  const ringOpacity = Math.max(0, 1 - p * 1.15);

  // Sharp 4-frame chromatic aberration & radial light burst
  const flashOpacity = localFrame <= 4 ? Math.max(0, 1 - localFrame / 4.2) : 0;
  const chromaOffset = localFrame <= 4 ? (4 - localFrame) * 10 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 70,
        overflow: 'hidden',
      }}
    >
      {/* 4-frame radial white/cyan impact bloom */}
      {flashOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${cx}px ${cy}px, rgba(255,255,255,${
              0.72 * flashOpacity
            }) 0%, rgba(96,205,255,${0.28 * flashOpacity}) 28%, rgba(168,85,247,${
              0.12 * flashOpacity
            }) 52%, rgba(9,9,11,0) 76%)`,
            mixBlendMode: 'screen',
          }}
        />
      )}

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* RGB Chromatic Split Shockwave Rings (frames 0..4) */}
        {chromaOffset > 0 && (
          <>
            <circle
              cx={cx - chromaOffset}
              cy={cy}
              r={ringRadius * 0.65}
              fill="none"
              stroke="#FF2E63"
              strokeWidth={14 * flashOpacity}
              strokeOpacity={0.75 * flashOpacity}
            />
            <circle
              cx={cx + chromaOffset}
              cy={cy}
              r={ringRadius * 0.65}
              fill="none"
              stroke="#22D3EE"
              strokeWidth={14 * flashOpacity}
              strokeOpacity={0.75 * flashOpacity}
            />
          </>
        )}

        {/* Primary crisp white shockwave */}
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={Math.max(1, (1 - eased) * 16)}
          strokeOpacity={ringOpacity * 0.72}
        />

        {/* Secondary warm amber/violet harmonic ring */}
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius * 0.72}
          fill="none"
          stroke={TOKENS.accentBlue}
          strokeWidth={Math.max(1, (1 - eased) * 8)}
          strokeOpacity={ringOpacity * 0.48}
          strokeDasharray="16 24"
        />

        {/* 360° Floral Radial Light Streaks */}
        {PETAL_RAYS.map((ray) => {
          const rad = (ray.angleDeg * Math.PI) / 180;
          const innerR = 30 + eased * ray.length * 0.62;
          const outerR = innerR + (1 - eased * 0.72) * 180;
          const x1 = cx + Math.cos(rad) * innerR;
          const y1 = cy + Math.sin(rad) * innerR;
          const x2 = cx + Math.cos(rad) * outerR;
          const y2 = cy + Math.sin(rad) * outerR;
          const rayOpacity = clamp(1 - p * 1.25, 0, 1) * 0.85;

          return (
            <line
              key={ray.id}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={ray.color}
              strokeWidth={ray.width * (1 - p * 0.6)}
              strokeLinecap="round"
              strokeOpacity={rayOpacity}
            />
          );
        })}
      </svg>
    </div>
  );
};
