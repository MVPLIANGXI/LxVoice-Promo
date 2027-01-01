import React from 'react';
import { TOKENS } from '../../config/tokens';

/**
 * 1:1 Authentic Lxvoice Enabled Module Bar (64 x 676).
 * Matches p7-voice-1280.png, wide-before-after.png & rail-notes-5.png:
 * - Top: Pointy-top regular hexagon ("文字", 44x44) with chat icon & cutout-ring blue unread badge "3"
 * - Bottom: Rounded-square (44x44, 8px radius) Settings gear button
 */
export const ModuleRailPiece: React.FC = () => {
  return (
    <div
      style={{
        width: 64,
        height: 676,
        padding: '12px 0 12px 0',
        background: TOKENS.micaPaneBg,
        borderRight: `1px solid ${TOKENS.borderSubtle}`,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* Enabled functional module: Base Text ("文字") in authentic pointy-top hexagon */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ position: 'relative', width: 44, height: 44 }}>
          <svg width="44" height="44" viewBox="0 0 100 100" style={{ display: 'block' }}>
            <polygon
              points="50,2 93.3,26 93.3,74 50,98 6.7,74 6.7,26"
              fill={TOKENS.surfaceRaised}
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: TOKENS.textPrimary,
            }}
          >
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none">
              <path
                d="M3.8 5.2A2.2 2.2 0 0 1 6 3H14A2.2 2.2 0 0 1 16.2 5.2V11.2A2.2 2.2 0 0 1 14 13.4H8.6L5 16.5V13.4A2.2 2.2 0 0 1 3.8 11.2V5.2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line x1="7" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="7" y1="10" x2="11" y2="10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
          {/* Protruding top-right unread badge with 2px rail-color cutout ring (rail-notes-5.png) */}
          <div
            style={{
              position: 'absolute',
              right: -5,
              top: -5,
              width: 16,
              height: 16,
              borderRadius: 8,
              background: TOKENS.accentBlue,
              color: '#000000',
              fontSize: 10.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 0 2px ${TOKENS.micaPaneBg}`,
            }}
          >
            3
          </div>
        </div>
        <span style={{ fontSize: 11, color: TOKENS.textSecondary }}>文字</span>
      </div>

      {/* Bottom Rounded-Square Settings Button (44x44, CornerRadius=8, exact wide-before-after.png) */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          background: TOKENS.surfaceRaised,
          border: `1px solid ${TOKENS.borderLight}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: TOKENS.textSecondary,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
