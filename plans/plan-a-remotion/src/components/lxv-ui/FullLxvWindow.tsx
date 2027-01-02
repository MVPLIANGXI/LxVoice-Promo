import React from 'react';
import { TOKENS } from '../../config/tokens';
import { LXV_WINDOW_HEIGHT, LXV_WINDOW_WIDTH } from './LxvWindowFrame';
import { TitleBarPiece } from './TitleBarPiece';
import { ServerHeaderPiece } from './ServerHeaderPiece';
import { ChannelListPiece } from './ChannelListPiece';
import { ModuleRailPiece } from './ModuleRailPiece';
import { BoardHeaderPiece } from './BoardHeaderPiece';
import { VoiceRingInnerPiece } from './VoiceRingInnerPiece';
import { VoiceRingOuterPiece } from './VoiceRingOuterPiece';
import { VoiceControlBarPiece } from './VoiceControlBarPiece';

export interface FullLxvWindowProps {
  theme?: 'dark' | 'light';
  frame?: number;
  liveIntensity?: number;
  /** Optional custom content inside right workspace (e.g. ChannelPreview in Trans B) */
  customWorkspace?: React.ReactNode;
  /** Highlight hex module tile click */
  hexClicked?: boolean;
  /** Show only clean window shell (no voice ring members) */
  emptyWorkspace?: boolean;
}

/**
 * Complete assembled 1280x720 Lxvoice Windows 11 Client in BOTH authentic Dark & Light Mica themes.
 * Light theme strictly follows client/windows/Styles/ThemeTokens.xaml (Dev2 10.2):
 * #F3F3F3 Mica base, #80FFFFFF translucent panes, #9A6412 deep amber speaking halo, #005FB8 accent.
 */
export const FullLxvWindow: React.FC<FullLxvWindowProps> = ({
  theme = 'dark',
  frame = 0,
  liveIntensity = 1,
  customWorkspace,
  hexClicked = false,
  emptyWorkspace = false,
}) => {
  if (theme === 'dark') {
    return (
      <div
        style={{
          position: 'relative',
          width: LXV_WINDOW_WIDTH,
          height: LXV_WINDOW_HEIGHT,
          borderRadius: 10,
          background: 'linear-gradient(150deg, #212428 0%, #1C1E21 55%, #191B1E 100%)',
          border: `1px solid ${TOKENS.borderLight}`,
          boxShadow: '0 28px 72px rgba(0,0,0,0.72), 0 1px 0 rgba(255,255,255,0.14) inset',
          overflow: 'hidden',
          fontFamily: TOKENS.fontSans,
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0 }}>
          <TitleBarPiece />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 44 }}>
          <ServerHeaderPiece />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 124 }}>
          <ChannelListPiece />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 296,
            top: 44,
            filter: hexClicked ? 'brightness(1.22)' : 'none',
          }}
        >
          <ModuleRailPiece />
        </div>

        {customWorkspace ? (
          <div style={{ position: 'absolute', left: 360, top: 44, width: 920, height: 676 }}>
            {customWorkspace}
          </div>
        ) : emptyWorkspace ? null : (
          <>
            <div style={{ position: 'absolute', left: 360, top: 44 }}>
              <BoardHeaderPiece />
            </div>
            <div style={{ position: 'absolute', left: 540, top: 76 }}>
              <VoiceRingOuterPiece frame={frame} liveIntensity={liveIntensity} />
            </div>
            <div style={{ position: 'absolute', left: 630, top: 160 }}>
              <VoiceRingInnerPiece frame={frame} liveIntensity={liveIntensity} />
            </div>
            <div style={{ position: 'absolute', left: 657, top: 640 }}>
              <VoiceControlBarPiece />
            </div>
          </>
        )}
      </div>
    );
  }

  // ===== AUTHENTIC LIGHT MICA THEME (ThemeTokens.xaml Light) =====
  const lightPrimary = 'rgba(0, 0, 0, 0.89)';
  const lightSecondary = 'rgba(0, 0, 0, 0.62)';
  const lightBorder = 'rgba(0, 0, 0, 0.08)';
  const lightAccent = '#005FB8';
  const lightSpeaking = '#9A6412';
  const lightAvatars = ['#3F5A6B', '#574B70', '#6A4B40', '#3D6650', '#5B583E', '#664255'];

  const lightInner = [
    { initial: '小', name: '小明', color: lightAvatars[4], angle: -90, speaking: true },
    { initial: '阿', name: '阿澈', color: lightAvatars[2], angle: 0 },
    { initial: '林', name: '林一', color: lightAvatars[4], angle: 90 },
    { initial: 'N', name: 'Nara', color: lightAvatars[0], angle: 180 },
  ];
  const lightOuter = [
    { initial: '老', name: '老周', color: lightAvatars[3], angle: -90 },
    { initial: '苏', name: '苏打水', color: lightAvatars[4], angle: -30 },
    { initial: '陈', name: '陈小北', color: lightAvatars[0], angle: 30 },
    { initial: 'K', name: 'Kite', color: lightAvatars[1], angle: 90 },
    { initial: '夜', name: '夜航西飞', color: lightAvatars[4], angle: 150 },
    { initial: '米', name: '米粒', color: lightAvatars[2], angle: 210, speaking: true },
  ];
  const members = ['凉席', '小明', '阿澈', '林一', 'Nara', '老周', '苏打水', '陈小北', 'Kite', '夜航西飞', '米粒'];

  return (
    <div
      style={{
        position: 'relative',
        width: LXV_WINDOW_WIDTH,
        height: LXV_WINDOW_HEIGHT,
        borderRadius: 10,
        background: 'linear-gradient(150deg, #F5F7FA 0%, #F3F3F3 55%, #EFEFEF 100%)',
        border: '1px solid rgba(0, 0, 0, 0.12)',
        boxShadow: '0 28px 72px rgba(0,0,0,0.45)',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
        color: lightPrimary,
      }}
    >
      {/* Light TitleBar */}
      <div
        style={{
          height: 44,
          padding: '0 16px 0 14px',
          background: '#F4F5F7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width={18} height={18} viewBox="0 0 256 256">
            <rect x="8" y="8" width="240" height="240" rx="52" fill={lightAccent} />
            <g fill="#FFFFFF">
              <polygon points="34,88 54,88 54,148 78,148 78,168 34,168" />
              <polygon points="88,88 112,88 150,168 126,168" />
              <polygon points="126,88 150,88 112,168 88,168" />
              <polygon points="160,88 184,88 203,168 179,168" />
              <polygon points="198,88 222,88 203,168 179,168" />
            </g>
          </svg>
          <span style={{ fontSize: 12.5, color: lightPrimary }}>Lxvoice</span>
          <span style={{ fontSize: 12.5, color: lightSecondary }}>槐序小屋</span>
        </div>
        <div style={{ display: 'flex', gap: 28, color: lightSecondary, fontSize: 12 }}>
          <span>—</span>
          <span>□</span>
          <span>×</span>
        </div>
      </div>

      {/* Light Left Pane (296px) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 44,
          width: 296,
          height: 676,
          background: 'rgba(255, 255, 255, 0.56)',
          borderRight: `1px solid ${lightBorder}`,
          padding: 8,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
          <div
            style={{
              flex: 1,
              height: 64,
              borderRadius: 8,
              background: 'rgba(255,255,255,0.78)',
              border: `1px solid ${lightBorder}`,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            槐序小屋
          </div>
          <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: lightSecondary }}>
            ⏻
          </div>
        </div>
        <div style={{ height: 1, background: lightBorder, marginBottom: 8 }} />
        <div style={{ padding: '6px 10px 6px 36px', fontSize: 13.5 }}>公告</div>
        <div style={{ padding: '6px 10px 6px 36px', fontSize: 13.5, fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
          <span>闲聊</span>
          <span style={{ background: lightAccent, color: '#FFF', borderRadius: 8, padding: '0 6px', fontSize: 10.5, lineHeight: '16px' }}>3</span>
        </div>
        <div
          style={{
            marginTop: 2,
            height: 34,
            borderRadius: 6,
            background: 'rgba(0,0,0,0.05)',
            padding: '0 10px 0 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <div style={{ position: 'absolute', left: 2, top: 9, width: 3, height: 16, borderRadius: 1.5, background: lightAccent }} />
          <span style={{ fontSize: 13.5, paddingLeft: 18 }}>休息室</span>
          <span style={{ fontSize: 12, color: lightSecondary }}>11</span>
        </div>
        <div style={{ paddingLeft: 44, marginTop: 2 }}>
          {members.map((n) => (
            <div key={n} style={{ height: 30, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  background: 'rgba(0,0,0,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  color: lightSecondary,
                }}
              >
                {n[0]}
              </span>
              <span>{n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Light Module Rail (64px) */}
      <div
        style={{
          position: 'absolute',
          left: 296,
          top: 44,
          width: 64,
          height: 676,
          background: 'rgba(255, 255, 255, 0.56)',
          borderRight: `1px solid ${lightBorder}`,
          padding: '12px 0',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{ position: 'relative', width: 44, height: 44 }}>
            <svg width="44" height="44" viewBox="0 0 100 100">
              <polygon
                points="50,2 93.3,26 93.3,74 50,98 6.7,74 6.7,26"
                fill="rgba(255,255,255,0.82)"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="2.4"
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: lightPrimary, fontSize: 15 }}>
              💬
            </div>
            <div
              style={{
                position: 'absolute',
                right: -5,
                top: -5,
                width: 16,
                height: 16,
                borderRadius: 8,
                background: lightAccent,
                color: '#FFF',
                fontSize: 10.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 2px #F6F6F6',
              }}
            >
              3
            </div>
          </div>
          <span style={{ fontSize: 11, color: lightSecondary }}>文字</span>
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.8)',
            border: `1px solid ${lightBorder}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: lightSecondary,
          }}
        >
          ⚙
        </div>
      </div>

      {/* Light Voice Board */}
      <div style={{ position: 'absolute', left: 360, top: 44, width: 920, height: 676 }}>
        <div style={{ height: 44, padding: '0 20px 0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>
            休息室 <span style={{ fontWeight: 400, fontSize: 12.5, color: lightSecondary }}>· 语音频道 · 11 人</span>
          </span>
          <span style={{ fontSize: 12.5, color: lightSecondary }}>小明、米粒 正在说话</span>
        </div>

        {/* Center Self */}
        <div style={{ position: 'absolute', left: 460, top: 306, transform: 'translate(-50%, -44%)', textAlign: 'center' }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: '50%',
              background: '#0078D4',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 500,
              boxShadow: `0 0 0 2.5px #F3F3F3, 0 0 0 4.5px ${lightAccent}`,
            }}
          >
            凉
          </div>
          <div style={{ marginTop: 5, fontSize: 12.5 }}>凉席</div>
        </div>

        {/* Inner 4 */}
        {lightInner.map((m) => {
          const r = (m.angle * Math.PI) / 180;
          return (
            <div
              key={m.name}
              style={{
                position: 'absolute',
                left: 460 + Math.cos(r) * 116,
                top: 306 + Math.sin(r) * 116,
                transform: 'translate(-50%, -44%)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: m.color,
                  color: '#F7F6F3',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  boxShadow: m.speaking ? `0 0 0 2.6px ${lightSpeaking}, 0 0 0 8px rgba(154,100,18,0.28)` : 'none',
                }}
              >
                {m.initial}
              </div>
              <div style={{ marginTop: 5, fontSize: 12.5 }}>{m.name}</div>
            </div>
          );
        })}

        {/* Outer 6 */}
        {lightOuter.map((m) => {
          const r = (m.angle * Math.PI) / 180;
          return (
            <div
              key={m.name}
              style={{
                position: 'absolute',
                left: 460 + Math.cos(r) * 228,
                top: 306 + Math.sin(r) * 228,
                transform: 'translate(-50%, -44%)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: m.color,
                  color: '#F7F6F3',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  boxShadow: m.speaking ? `0 0 0 2.6px ${lightSpeaking}, 0 0 0 8px rgba(154,100,18,0.28)` : 'none',
                }}
              >
                {m.initial}
              </div>
              <div style={{ marginTop: 5, fontSize: 12.5 }}>{m.name}</div>
            </div>
          );
        })}

        {/* Light Floating Control Bar */}
        <div
          style={{
            position: 'absolute',
            left: 297,
            top: 596,
            width: 326,
            height: 52,
            borderRadius: 16,
            background: 'rgba(255,255,255,0.88)',
            border: `1px solid ${lightBorder}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 13,
          }}
        >
          <span style={{ padding: '6px 12px', borderRadius: 6, background: 'rgba(0,0,0,0.04)', border: `1px solid ${lightBorder}` }}>🎙 ⌃</span>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: 'rgba(0,0,0,0.04)', border: `1px solid ${lightBorder}` }}>🔊 ⌃</span>
          <span style={{ padding: '6px 12px', borderRadius: 6, background: 'rgba(0,0,0,0.04)', border: `1px solid ${lightBorder}` }}>
            <span style={{ color: '#C42B1C', marginRight: 5 }}>✕</span>离开语音
          </span>
        </div>
      </div>
    </div>
  );
};
