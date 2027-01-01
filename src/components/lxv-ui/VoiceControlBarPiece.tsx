import React from 'react';
import { TOKENS } from '../../config/tokens';

/**
 * 1:1 Authentic Lxvoice Floating Voice Control Bar (326 x 52).
 * Directly built from client/windows/Controls/VoiceControlBar.xaml & p7-voice-1280.png:
 * [Mic 40x36] [Chevron 26x36] | [Speaker 40x36] [Chevron 26x36] | [× 离开语音]
 * Zero invented buttons, zero beta test hooks.
 */
export const VoiceControlBarPiece: React.FC = () => {
  const iconButtonStyle: React.CSSProperties = {
    height: 36,
    borderRadius: 6,
    background: TOKENS.surfaceButton,
    border: `1px solid ${TOKENS.borderLight}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: TOKENS.textPrimary,
    boxSizing: 'border-box',
  };

  return (
    <div
      style={{
        width: 326,
        height: 52,
        borderRadius: 16,
        background: TOKENS.surfaceControlBar,
        border: `1px solid ${TOKENS.borderLight}`,
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.38)',
        padding: '0 10px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* Mic ToggleButton (40x36) */}
      <div style={{ ...iconButtonStyle, width: 40 }}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <rect x="7" y="2.8" width="6" height="9.4" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 9.8A5.5 5.5 0 0 0 15.5 9.8M10 15.3V17.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Input Device Chevron (26x36) */}
      <div style={{ ...iconButtonStyle, width: 26, color: TOKENS.textSecondary }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 7.6L6 4.1L9.5 7.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </div>

      {/* Vertical Divider */}
      <div style={{ width: 1, height: 26, background: TOKENS.borderLight, margin: '0 4px' }} />

      {/* Deafen / Output ToggleButton (40x36, speaker glyph matching p7-voice-1280.png) */}
      <div style={{ ...iconButtonStyle, width: 40 }}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <path
            d="M3.2 7.8H6.5L10.8 4.2V15.8L6.5 12.2H3.2V7.8ZM13.6 7.2A3.6 3.6 0 0 1 13.6 12.8M15.6 5.2A6.2 6.2 0 0 1 15.6 14.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Output Device Chevron (26x36) */}
      <div style={{ ...iconButtonStyle, width: 26, color: TOKENS.textSecondary }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 7.6L6 4.1L9.5 7.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </div>

      {/* Vertical Divider */}
      <div style={{ width: 1, height: 26, background: TOKENS.borderLight, margin: '0 4px' }} />

      {/* Leave Voice Button (red × glyph + white text "离开语音", exact VoiceControlBar.xaml) */}
      <div
        style={{
          ...iconButtonStyle,
          padding: '0 14px 0 12px',
          gap: 7,
          fontSize: 13,
          color: TOKENS.textPrimary,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
          <path d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5" stroke={TOKENS.dangerRose} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <span>离开语音</span>
      </div>
    </div>
  );
};
