import React from 'react';
import { clamp, easeInOutCubic } from '../../utils/math';

export interface GlassSheenSweepProps {
  /** 0..1 sweep progress across the 1340x780 frosted acrylic panel */
  progress: number;
}

/**
 * Diagonal frosted-glass specular light sweep across the assembled LXV panel in Beat 6.
 */
export const GlassSheenSweep: React.FC<GlassSheenSweepProps> = ({ progress }) => {
  if (progress <= 0 || progress >= 1) {
    return null;
  }

  const eased = easeInOutCubic(clamp(progress, 0, 1));
  const translateX = -520 + eased * 2240;
  const opacity = Math.sin(progress * Math.PI);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 10,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    >
      {/* Primary specular band */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: 0,
          width: 320,
          transform: `translate3d(${translateX}px, 0, 0) skewX(-28deg)`,
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 28%, rgba(255,255,255,0.22) 50%, rgba(96,205,255,0.12) 64%, rgba(255,255,255,0) 100%)',
          opacity: opacity * 0.92,
          mixBlendMode: 'screen',
        }}
      />
      {/* Crisp razor secondary reflection line */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: 0,
          width: 44,
          transform: `translate3d(${translateX - 96}px, 0, 0) skewX(-28deg)`,
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%)',
          opacity: opacity * 0.85,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
};
