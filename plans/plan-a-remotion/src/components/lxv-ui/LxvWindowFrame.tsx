import React from 'react';
import { TOKENS } from '../../config/tokens';

/** Exact default wide window size of Lxvoice Windows client (1280 x 720) */
export const LXV_WINDOW_WIDTH = 1280;
export const LXV_WINDOW_HEIGHT = 720;

export interface LxvWindowFrameProps {
  /** 0..1 visibility of blueprint slot guides during scatter/assembly */
  slotOutlineOpacity?: number;
  /** 0..1 final elevation boost in Beat 6 */
  elevationProgress?: number;
  /** Subtle ambient shadow/glow intensity */
  glowOpacity?: number;
  children?: React.ReactNode;
}

/**
 * 1:1 Authentic Lxvoice Windows 11 Dark Mica base window (1280 x 720).
 * Neutral dark charcoal Mica surface matching p7-voice-1280.png & tree-speaking-1280x720.png,
 * framed with crisp 1px specular border and soft studio shadow.
 */
export const LxvWindowFrame: React.FC<LxvWindowFrameProps> = ({
  slotOutlineOpacity = 0,
  elevationProgress = 0,
  glowOpacity = 0.5,
  children,
}) => {
  const shadowBlur = 64 + elevationProgress * 36;
  const shadowY = 24 + elevationProgress * 18;

  return (
    <div
      style={{
        position: 'relative',
        width: LXV_WINDOW_WIDTH,
        height: LXV_WINDOW_HEIGHT,
        borderRadius: 10,
        background: `linear-gradient(150deg, #212428 0%, #1C1E21 55%, #191B1E 100%)`,
        border: `1px solid ${TOKENS.borderLight}`,
        boxShadow: [
          `0 ${shadowY}px ${shadowBlur}px rgba(0, 0, 0, 0.78)`,
          `0 0 0 1px rgba(0, 0, 0, 0.45)`,
          `0 1px 0 0 ${TOKENS.borderHighlightTop} inset`,
          `0 0 90px rgba(255, 255, 255, ${0.03 * glowOpacity})`,
        ].join(', '),
        fontFamily: TOKENS.fontSans,
        color: TOKENS.textPrimary,
      }}
    >
      {/* Subtle Mica ambient warmth (extremely restrained, matching real Windows 11 Mica) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 10,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '26%',
            top: '-18%',
            width: 560,
            height: 420,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '6%',
            bottom: '-15%',
            width: 480,
            height: 360,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(232, 176, 75, 0.03) 0%, rgba(232, 176, 75, 0) 70%)',
          }}
        />

        {/* Blueprint slot hairlines visible during multi-cursor assembly */}
        {slotOutlineOpacity > 0.01 && (
          <svg
            width={LXV_WINDOW_WIDTH}
            height={LXV_WINDOW_HEIGHT}
            style={{ position: 'absolute', inset: 0, opacity: slotOutlineOpacity }}
          >
            {/* Title bar (44px) */}
            <line x1="0" y1="44" x2="1280" y2="44" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 6" />
            {/* Channel pane right edge (296px) */}
            <line x1="296" y1="44" x2="296" y2="720" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 6" />
            {/* Module rail right edge (296 + 64 = 360px) */}
            <line x1="360" y1="44" x2="360" y2="720" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 6" />
            {/* Server header bottom edge (44 + 80 = 124px) */}
            <line x1="0" y1="124" x2="296" y2="124" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 6" />
            {/* Concentric voice ring center reference */}
            <circle
              cx="820"
              cy="346"
              r="142"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeDasharray="4 7"
            />
            <circle
              cx="820"
              cy="346"
              r="224"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="4 7"
            />
            {/* Bottom floating voice control bar slot */}
            <rect
              x="657"
              y="640"
              width="326"
              height="52"
              rx="16"
              fill="rgba(255,255,255,0.02)"
              stroke="rgba(96,205,255,0.20)"
              strokeDasharray="5 6"
            />
          </svg>
        )}
      </div>

      {children}
    </div>
  );
};
