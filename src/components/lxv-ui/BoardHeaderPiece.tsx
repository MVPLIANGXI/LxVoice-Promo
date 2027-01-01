import React from 'react';
import { TOKENS } from '../../config/tokens';

/**
 * 1:1 Authentic Voice Board Top Header Row (920 x 44).
 * Exact typography & placement from p6-voice-11-speaking-1280.png & p7-voice-1280.png:
 * Left: Speaker glyph + "休息室 · 语音频道 · 11 人"
 * Right: "小明、米粒 正在说话"
 */
export const BoardHeaderPiece: React.FC = () => {
  return (
    <div
      style={{
        width: 920,
        height: 44,
        padding: '0 20px 0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        fontFamily: TOKENS.fontSans,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <path
            d="M3.2 7.8H6.5L10.8 4.2V15.8L6.5 12.2H3.2V7.8ZM13.6 7.2A3.6 3.6 0 0 1 13.6 12.8M15.6 5.2A6.2 6.2 0 0 1 15.6 14.8"
            stroke={TOKENS.textSecondary}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span style={{ fontSize: 14, fontWeight: 600, color: TOKENS.textPrimary }}>休息室</span>
        <span style={{ fontSize: 12.5, color: TOKENS.textSecondary }}>· 语音频道 · 11 人</span>
      </div>

      <span style={{ fontSize: 12.5, color: TOKENS.textSecondary }}>小明、米粒 正在说话</span>
    </div>
  );
};
