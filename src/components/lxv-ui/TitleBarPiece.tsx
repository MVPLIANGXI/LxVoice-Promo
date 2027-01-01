import React from 'react';
import { TOKENS } from '../../config/tokens';

/**
 * 1:1 Authentic Lxvoice Windows 11 TitleBar (1280 x 44).
 * Exact layout from MainWindow.xaml & app-icon-lxv-2026-11-12/preview.png:
 * Left: 18px LXV blue icon + "Lxvoice" + muted server name "槐序小屋"
 * Right: Windows 11 native minimize / maximize / close chrome.
 */
export const TitleBarPiece: React.FC = () => {
  return (
    <div
      style={{
        width: 1280,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px 0 14px',
        background: TOKENS.micaTitleBarBg,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        boxSizing: 'border-box',
        fontFamily: TOKENS.fontSans,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Official LXV App Icon (tools/app-icon/lxv-app-icon.svg) */}
        <svg width={18} height={18} viewBox="0 0 256 256" style={{ display: 'block' }}>
          <rect x="8" y="8" width="240" height="240" rx="52" fill={TOKENS.lxvLogoBlue} />
          <g fill="#FFFFFF">
            <polygon points="34,88 54,88 54,148 78,148 78,168 34,168" />
            <polygon points="88,88 112,88 150,168 126,168" />
            <polygon points="126,88 150,88 112,168 88,168" />
            <polygon points="160,88 184,88 203,168 179,168" />
            <polygon points="198,88 222,88 203,168 179,168" />
          </g>
        </svg>
        <span style={{ fontSize: 12.5, fontWeight: 400, color: TOKENS.textPrimary }}>Lxvoice</span>
        <span style={{ fontSize: 12.5, fontWeight: 400, color: TOKENS.textSecondary }}>槐序小屋</span>
      </div>

      {/* Windows 11 Caption Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 28, color: TOKENS.textSecondary }}>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <rect x="0.8" y="0.8" width="8.4" height="8.4" rx="1" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" strokeWidth="1.1" />
          <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      </div>
    </div>
  );
};
