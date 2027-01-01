import React from 'react';
import { TOKENS } from '../../config/tokens';

interface TreeMember {
  initial: string;
  name: string;
  muted?: boolean;
}

const LOUNGE_MEMBERS: TreeMember[] = [
  { initial: '凉', name: '凉席' },
  { initial: '小', name: '小明' },
  { initial: '阿', name: '阿澈' },
  { initial: '林', name: '林一' },
  { initial: 'N', name: 'Nara' },
  { initial: '老', name: '老周' },
  { initial: '苏', name: '苏打水' },
  { initial: '陈', name: '陈小北' },
  { initial: 'K', name: 'Kite' },
  { initial: '夜', name: '夜航西飞' },
  { initial: '米', name: '米粒' },
];

const SQUAD_MEMBERS: TreeMember[] = [
  { initial: 'V', name: 'Vega_长夜' },
  { initial: '老', name: '老鹰' },
  { initial: '沈', name: '沈知' },
];

const ChatIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
    <path
      d="M4 5.2A2.2 2.2 0 0 1 6.2 3H13.8A2.2 2.2 0 0 1 16 5.2V11.2A2.2 2.2 0 0 1 13.8 13.4H8.6L5.2 16.4V13.4A2.2 2.2 0 0 1 4 11.2V5.2Z"
      stroke={TOKENS.textSecondary}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <line x1="7" y1="7" x2="13" y2="7" stroke={TOKENS.textSecondary} strokeWidth="1.2" strokeLinecap="round" />
    <line x1="7" y1="10" x2="11" y2="10" stroke={TOKENS.textSecondary} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const SpeakerIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
    <path
      d="M3.2 7.8H6.5L10.8 4.2V15.8L6.5 12.2H3.2V7.8ZM13.6 7.2A3.6 3.6 0 0 1 13.6 12.8M15.6 5.2A6.2 6.2 0 0 1 15.6 14.8"
      stroke={TOKENS.textSecondary}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronDown: React.FC = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
    <path d="M2.5 4.2L6 7.8L9.5 4.2" stroke={TOKENS.textSecondary} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/**
 * 1:1 Authentic Lxvoice Left Channel Tree (296 x 596).
 * Matches p7-voice-1280.png & ChannelPane.xaml:
 * - Text channel shortcuts at top ("公告", "闲聊" with unread badge 3)
 * - Selected expanded Voice Channel ("休息室 11") with left blue selection pill
 * - Subtle neutral 20x20 initial circles for member rows
 * - Second expanded Voice Channel ("开黑房 3") below
 */
export const ChannelListPiece: React.FC = () => {
  return (
    <div
      style={{
        width: 296,
        height: 596,
        padding: '8px 8px',
        background: TOKENS.micaPaneBg,
        borderRight: `1px solid ${TOKENS.borderSubtle}`,
        borderBottomLeftRadius: 10,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* Text Channel: 公告 */}
      <div
        style={{
          height: 32,
          padding: '0 10px 0 36px',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <ChatIcon />
        <span style={{ fontSize: 13.5, color: TOKENS.textPrimary }}>公告</span>
      </div>

      {/* Text Channel: 闲聊 (with authentic unread capsule pill aligned right) */}
      <div
        style={{
          height: 32,
          padding: '0 10px 0 36px',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ChatIcon />
          <span style={{ fontSize: 13.5, fontWeight: 600, color: TOKENS.textPrimary }}>闲聊</span>
        </div>
        <div
          style={{
            minWidth: 16,
            height: 16,
            borderRadius: 8,
            background: TOKENS.accentBlue,
            color: '#000000',
            fontSize: 10.5,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 4px',
          }}
        >
          3
        </div>
      </div>

      {/* Active Selected Voice Channel: 休息室 */}
      <div
        style={{
          height: 34,
          padding: '0 10px 0 14px',
          borderRadius: 6,
          background: TOKENS.surfaceSubtle,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          marginTop: 2,
        }}
      >
        {/* Left Windows Accent Selection Pill */}
        <div
          style={{
            position: 'absolute',
            left: 2,
            top: 9,
            width: 3,
            height: 16,
            borderRadius: 1.5,
            background: TOKENS.accentBlue,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ChevronDown />
          <SpeakerIcon />
          <span style={{ fontSize: 13.5, color: TOKENS.textPrimary }}>休息室</span>
        </div>
        <span style={{ fontSize: 12, color: TOKENS.textSecondary }}>11</span>
      </div>

      {/* 11 Indented Member Rows (subtle 20x20 neutral initial discs, exact ChannelPane.xaml) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingLeft: 44 }}>
        {LOUNGE_MEMBERS.map((m) => (
          <div
            key={m.name}
            style={{
              height: 30,
              paddingRight: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                background: TOKENS.surfaceSubtle,
                border: `1px solid ${TOKENS.borderSubtle}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                color: TOKENS.textSecondary,
                flexShrink: 0,
              }}
            >
              {m.initial}
            </div>
            <span style={{ fontSize: 13, color: TOKENS.textPrimary }}>{m.name}</span>
          </div>
        ))}
      </div>

      {/* Second Expanded Voice Channel: 开黑房 */}
      <div
        style={{
          height: 34,
          padding: '0 10px 0 14px',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 4,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ChevronDown />
          <SpeakerIcon />
          <span style={{ fontSize: 13.5, color: TOKENS.textPrimary }}>开黑房</span>
        </div>
        <span style={{ fontSize: 12, color: TOKENS.textSecondary }}>3</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingLeft: 44 }}>
        {SQUAD_MEMBERS.map((m) => (
          <div
            key={m.name}
            style={{
              height: 30,
              paddingRight: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                background: TOKENS.surfaceSubtle,
                border: `1px solid ${TOKENS.borderSubtle}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                color: TOKENS.textSecondary,
                flexShrink: 0,
              }}
            >
              {m.initial}
            </div>
            <span style={{ fontSize: 13, color: TOKENS.textPrimary }}>{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
