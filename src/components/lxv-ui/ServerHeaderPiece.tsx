import React from 'react';
import { TOKENS } from '../../config/tokens';

/**
 * 1:1 Authentic top-left Server Header Card inside ChannelPane (296 x 80).
 * Matches ChannelPane.xaml (B7 trim 2026-11-15) & wide-before-after.png:
 * Flat rounded ServerImageSlot card with vertically centered server name + right power disconnect button.
 */
export const ServerHeaderPiece: React.FC = () => {
  return (
    <div
      style={{
        width: 296,
        height: 80,
        padding: '8px 8px 8px 8px',
        background: TOKENS.micaPaneBg,
        borderRight: `1px solid ${TOKENS.borderSubtle}`,
        borderBottom: `1px solid ${TOKENS.borderSubtle}`,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* ServerImageSlot card (64px tall, vertically centered name) */}
      <div
        style={{
          flex: 1,
          height: 64,
          borderRadius: 8,
          background: TOKENS.surfaceRaised,
          border: `1px solid ${TOKENS.borderSubtle}`,
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 600, color: TOKENS.textPrimary }}>槐序小屋</span>
      </div>

      {/* DisconnectServerButton (36x36 subtle button, E7E8 power glyph) */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: TOKENS.textSecondary,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 3V9.6M6.3 5.4A5.8 5.8 0 1 0 13.7 5.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};
