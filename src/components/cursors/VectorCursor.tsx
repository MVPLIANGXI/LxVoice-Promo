import React from 'react';

export interface VectorCursorProps {
  /** 'classic' = Windows white/black default arrow; 'neon' = high-saturation colorful arrow */
  variant?: 'classic' | 'neon';
  color?: string;
  size?: number;
  rotation?: number;
  scale?: number;
  opacity?: number;
  glowIntensity?: number;
  /** Offset so the exact pointer tip sits at (0, 0) */
  x?: number;
  y?: number;
  zIndex?: number;
}

/**
 * High-DPI vector Windows pointer arrow.
 * Tip of the arrow is anchored precisely at local (0, 0) so grab-binding is pixel-exact.
 */
export const VectorCursor: React.FC<VectorCursorProps> = ({
  variant = 'classic',
  color = '#FFFFFF',
  size = 34,
  rotation = 0,
  scale = 1,
  opacity = 1,
  glowIntensity = 0.85,
  x = 0,
  y = 0,
  zIndex = 50,
}) => {
  const isClassic = variant === 'classic';
  const fill = isClassic ? '#FFFFFF' : color;
  const stroke = isClassic ? '#09090B' : '#FFFFFF';
  const strokeWidth = isClassic ? 2.1 : 1.7;

  const dropShadow = isClassic
    ? `drop-shadow(0px 3px 6px rgba(0, 0, 0, 0.72))`
    : `drop-shadow(0px 0px ${Math.round(10 * glowIntensity)}px ${color})`;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`,
        transformOrigin: '0px 0px',
        opacity,
        pointerEvents: 'none',
        zIndex,
        willChange: 'transform, opacity',
      }}
    >
      <svg
        width={size}
        height={size * 1.25}
        viewBox="0 0 28 35"
        fill="none"
        style={{
          overflow: 'visible',
          filter: dropShadow,
          display: 'block',
        }}
      >
        {/* Inner specular sheen on neon cursors */}
        <path
          d="M 1.5 1.5 L 1.5 28.5 L 8.6 21.6 L 13.7 32.2 L 18.2 30.0 L 13.1 19.6 L 23.0 19.6 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        {!isClassic && (
          <path
            d="M 3.4 4.8 L 3.4 23.2 L 8.8 18.0 L 18.5 18.0 Z"
            fill="#FFFFFF"
            fillOpacity={0.22}
          />
        )}
      </svg>
    </div>
  );
};
