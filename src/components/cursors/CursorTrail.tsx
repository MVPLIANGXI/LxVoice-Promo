import React from 'react';
import { Vec2 } from '../../utils/math';

export interface CursorTrailItem {
  id: string;
  color: string;
  /** Ordered from oldest point -> newest (current cursor tip) */
  points: Vec2[];
  opacity?: number;
  width?: number;
}

export interface CursorTrailLayerProps {
  trails: CursorTrailItem[];
  width?: number;
  height?: number;
  zIndex?: number;
}

/**
 * Renders silky tapered luminous vector ribbons behind moving colorful cursors.
 * Uses multi-segment tapered strokes so trails curve cleanly along Bezier & spiral paths.
 */
export const CursorTrailLayer: React.FC<CursorTrailLayerProps> = ({
  trails,
  width = 1920,
  height = 1080,
  zIndex = 40,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex,
      }}
    >
      <g>
        {trails.map((trail) => {
          const pts = trail.points;
          const baseOpacity = trail.opacity ?? 0.85;
          const maxStroke = trail.width ?? 6;
          if (pts.length < 2 || baseOpacity <= 0.01) {
            return null;
          }

          return (
            <g key={trail.id}>
              {pts.slice(1).map((pt, i) => {
                const prev = pts[i];
                const t = (i + 1) / (pts.length - 1);
                const segOpacity = Math.pow(t, 1.9) * baseOpacity;
                const segWidth = Math.max(0.8, Math.pow(t, 1.45) * maxStroke);
                const ox = 5;
                const oy = 7;

                return (
                  <React.Fragment key={i}>
                    {/* Soft outer neon bloom pass (pure vector, zero software Gaussian blur cost) */}
                    <line
                      x1={prev.x + ox}
                      y1={prev.y + oy}
                      x2={pt.x + ox}
                      y2={pt.y + oy}
                      stroke={trail.color}
                      strokeWidth={segWidth * 2.6}
                      strokeLinecap="round"
                      strokeOpacity={segOpacity * 0.24}
                    />
                    {/* Crisp luminous core ribbon */}
                    <line
                      x1={prev.x + ox}
                      y1={prev.y + oy}
                      x2={pt.x + ox}
                      y2={pt.y + oy}
                      stroke={trail.color}
                      strokeWidth={segWidth}
                      strokeLinecap="round"
                      strokeOpacity={segOpacity}
                    />
                  </React.Fragment>
                );
              })}
            </g>
          );
        })}
      </g>
    </svg>
  );
};
