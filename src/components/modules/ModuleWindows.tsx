import React from 'react';
import { TOKENS } from '../../config/tokens';

export type ModuleCardKind = 'text' | 'music' | 'game' | 'devtools';

const windowShell = (accent: string, width = 560, height = 380): React.CSSProperties => ({
  width,
  height,
  borderRadius: 12,
  background: 'linear-gradient(155deg, #24272C 0%, #1C1E22 100%)',
  border: `1px solid rgba(255,255,255,0.13)`,
  boxShadow: `0 22px 54px rgba(0,0,0,0.68), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 36px ${accent}1A`,
  overflow: 'hidden',
  fontFamily: TOKENS.fontSans,
  color: TOKENS.textPrimary,
  display: 'flex',
  flexDirection: 'column',
  boxSizing: 'border-box',
});

const ModuleTitleBar: React.FC<{ title: string; badge: string; accent: string }> = ({
  title,
  badge,
  accent,
}) => (
  <div
    style={{
      height: 36,
      padding: '0 14px',
      background: 'rgba(255,255,255,0.035)',
      borderBottom: `1px solid ${TOKENS.borderSubtle}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <svg width="15" height="15" viewBox="0 0 100 100">
        <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill={accent} fillOpacity={0.22} stroke={accent} strokeWidth="6" />
      </svg>
      <span style={{ fontSize: 12.5, fontWeight: 600 }}>{title}</span>
      <span
        style={{
          fontSize: 10,
          padding: '1px 6px',
          borderRadius: 4,
          background: 'rgba(255,255,255,0.08)',
          color: TOKENS.textSecondary,
        }}
      >
        {badge}
      </span>
    </div>
    <div style={{ display: 'flex', gap: 14, color: TOKENS.textTertiary, fontSize: 11 }}>
      <span>—</span>
      <span>□</span>
      <span>×</span>
    </div>
  </div>
);

/** 1. Base Text Module Window (1:1 echo of client/modules/base-text/Window/TextWindow.xaml) */
export const BaseTextModuleWindow: React.FC<{ width?: number; height?: number }> = ({
  width = 560,
  height = 380,
}) => (
  <div style={windowShell(TOKENS.accentBlue, width, height)}>
    <ModuleTitleBar title="Lxvoice 文字" badge="官方模块 · 独立进程" accent={TOKENS.accentBlue} />
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <div
        style={{
          width: 128,
          background: 'rgba(255,255,255,0.02)',
          borderRight: `1px solid ${TOKENS.borderSubtle}`,
          padding: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ fontSize: 10.5, color: TOKENS.textTertiary, paddingLeft: 6 }}>文字频道</div>
        <div style={{ padding: '6px 8px', borderRadius: 6, background: 'rgba(96,205,255,0.14)', fontSize: 12, fontWeight: 600, color: TOKENS.textPrimary }}>
          💬 闲聊
        </div>
        <div style={{ padding: '6px 8px', borderRadius: 6, fontSize: 12, color: TOKENS.textSecondary }}>
          💬 开黑约人
        </div>
        <div style={{ padding: '6px 8px', borderRadius: 6, fontSize: 12, color: TOKENS.textSecondary }}>
          💬 公告
        </div>
      </div>

      <div style={{ flex: 1, padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: TOKENS.avatars[0], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>
              阿
            </div>
            <div>
              <div style={{ fontSize: 11, color: TOKENS.textSecondary }}>阿杰 · 12:14</div>
              <div style={{ marginTop: 3, padding: '6px 10px', borderRadius: '4px 10px 10px 10px', background: 'rgba(255,255,255,0.08)', fontSize: 12.5 }}>
                今晚 23 点开黑吗？我先占个位置
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: TOKENS.avatars[1], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>
              小
            </div>
            <div>
              <div style={{ fontSize: 11, color: TOKENS.textSecondary }}>小明 · 12:16</div>
              <div style={{ marginTop: 3, padding: '6px 10px', borderRadius: '4px 10px 10px 10px', background: 'rgba(255,255,255,0.08)', fontSize: 12.5 }}>
                来了来了，语音已经连上了！
              </div>
            </div>
          </div>

          {/* Own message aligned right with green server-ack tick */}
          <div style={{ alignSelf: 'flex-end', textAlign: 'right' }}>
            <div style={{ padding: '6px 11px', borderRadius: '10px 4px 10px 10px', background: '#1F4F6B', fontSize: 12.5, color: '#FFF' }}>
              马上进休息室 👌
            </div>
            <div style={{ fontSize: 10, color: TOKENS.confirmedGreen, marginTop: 3 }}>✓ 服务器已确认</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <div
            style={{
              flex: 1,
              height: 32,
              borderRadius: 6,
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${TOKENS.borderLight}`,
              padding: '0 10px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 11.5,
              color: TOKENS.textTertiary,
            }}
          >
            发到 # 闲聊 (纯文本)
          </div>
          <div
            style={{
              height: 32,
              padding: '0 14px',
              borderRadius: 6,
              background: TOKENS.accentBlue,
              color: '#051420',
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            发送
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** 2. Channel Jukebox / Music Deck Module Window */
export const MusicDeckModuleWindow: React.FC<{ width?: number; height?: number; t?: number }> = ({
  width = 560,
  height = 380,
  t = 0,
}) => {
  const progressPct = 28 + ((t * 4) % 58);
  return (
    <div style={windowShell('#E8B04B', width, height)}>
      <ModuleTitleBar title="频道点歌台" badge="服务端独立模块 · 配套窗口" accent="#E8B04B" />
      <div style={{ flex: 1, padding: 20, display: 'flex', gap: 20, alignItems: 'center' }}>
        {/* Muted vinyl album art */}
        <div
          style={{
            width: 158,
            height: 158,
            borderRadius: 14,
            background: 'linear-gradient(135deg, #3D3558 0%, #2B4257 52%, #6D5236 100%)',
            border: '1px solid rgba(255,255,255,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: '50%',
              border: '2px solid rgba(232,176,75,0.45)',
              background: 'radial-gradient(circle, #181A20 0%, #181A20 26%, rgba(232,176,75,0.18) 28%, rgba(24,26,32,0.85) 68%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#E8B04B' }} />
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: '#E8B04B', fontFamily: TOKENS.fontMono }}>NOW PLAYING · 120 BPM</div>
            <div style={{ fontSize: 20, fontWeight: 600, marginTop: 2 }}>Velvet Orbit</div>
            <div style={{ fontSize: 12.5, color: TOKENS.textSecondary, marginTop: 2 }}>LiangXi · 正在向「休息室」同步播音</div>
          </div>

          {/* Sleek Scrubber */}
          <div>
            <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.10)', overflow: 'hidden' }}>
              <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg, #60CDFF, #E8B04B)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: TOKENS.textTertiary, marginTop: 4, fontFamily: TOKENS.fontMono }}>
              <span>0:26</span>
              <span>1:30</span>
            </div>
          </div>

          {/* Queue preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
            <div style={{ fontSize: 11, color: TOKENS.textTertiary }}>播放队列</div>
            {['01 · Midnight Echo (小明 点播)', '02 · Glass Horizon (米粒 点播)'].map((item) => (
              <div
                key={item}
                style={{
                  padding: '6px 10px',
                  borderRadius: 7,
                  background: 'rgba(255,255,255,0.045)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  fontSize: 11.5,
                  color: TOKENS.textSecondary,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/** 3. Auxiliary Game Presence Module Card */
export const GamePresenceModuleWindow: React.FC<{ width?: number; height?: number }> = ({
  width = 560,
  height = 380,
}) => (
  <div style={windowShell('#A855F7', width, height)}>
    <ModuleTitleBar title="正在玩什么游戏" badge="辅助性模块 · 后台轻运行" accent="#A855F7" />
    <div style={{ flex: 1, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div
        style={{
          padding: 18,
          borderRadius: 12,
          background: 'rgba(168,85,247,0.09)',
          border: '1px solid rgba(168,85,247,0.26)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #6B5F86, #4F6D80)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
        >
          🎮
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: '#C084FC', fontWeight: 600 }}>已同步至同服成员名片</div>
          <div style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>Elden Ring · 联机大厅</div>
          <div style={{ fontSize: 12, color: TOKENS.textSecondary, marginTop: 3 }}>已游玩 2 小时 14 分钟 · 仅对当前服务器可见</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[
          { k: '常驻内存', v: '3.2 MB', note: '按需启用，停用即 0 占用' },
          { k: '打扰级别', v: '无常驻窗口', note: '只在成员卡片轻巧显示' },
        ].map((box) => (
          <div
            key={box.k}
            style={{
              padding: 14,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <div style={{ fontSize: 11, color: TOKENS.textTertiary }}>{box.k}</div>
            <div style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>{box.v}</div>
            <div style={{ fontSize: 11, color: TOKENS.textSecondary, marginTop: 4 }}>{box.note}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11.5, color: TOKENS.textTertiary, display: 'flex', justifyContent: 'space-between' }}>
        <span>模块崩溃隔离：不影响语音核心通话</span>
        <span style={{ color: '#4ADE80' }}>● 运行正常</span>
      </div>
    </div>
  </div>
);

/** 4. Module DevTools + Precision Hi-Fi Audio Meter Window */
export const DevToolsAudioModuleWindow: React.FC<{ width?: number; height?: number; t?: number }> = ({
  width = 560,
  height = 380,
  t = 0,
}) => (
  <div style={windowShell('#4ADE80', width, height)}>
    <ModuleTitleBar title="模块开发工具 · 音频仪表台" badge="公开模块规范 · Hi-Fi 仪器" accent="#4ADE80" />
    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', minHeight: 0 }}>
      {/* Left: Module Manifest Spec Snippet */}
      <div
        style={{
          padding: 16,
          borderRight: `1px solid ${TOKENS.borderSubtle}`,
          fontFamily: TOKENS.fontMono,
          fontSize: 11.5,
          lineHeight: 1.75,
          color: '#CBD5E1',
          background: 'rgba(0,0,0,0.22)',
        }}
      >
        <div style={{ color: '#64748B', marginBottom: 4 }}>// lxvoice-module.json</div>
        <div>{'{'}</div>
        <div style={{ paddingLeft: 14 }}>
          <span style={{ color: '#60CDFF' }}>"name"</span>: <span style={{ color: '#4ADE80' }}>"audio-scope"</span>,
        </div>
        <div style={{ paddingLeft: 14 }}>
          <span style={{ color: '#60CDFF' }}>"process"</span>: <span style={{ color: '#4ADE80' }}>"isolated"</span>,
        </div>
        <div style={{ paddingLeft: 14 }}>
          <span style={{ color: '#60CDFF' }}>"window"</span>: <span style={{ color: '#4ADE80' }}>"independent"</span>,
        </div>
        <div style={{ paddingLeft: 14 }}>
          <span style={{ color: '#60CDFF' }}>"zero_bg"</span>: <span style={{ color: '#E8B04B' }}>true</span>,
        </div>
        <div style={{ paddingLeft: 14 }}>
          <span style={{ color: '#60CDFF' }}>"actions"</span>: [<span style={{ color: '#4ADE80' }}>"read_vu"</span>]
        </div>
        <div>{'}'}</div>
      </div>

      {/* Right: Precision Hi-Fi Audio Meter */}
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>实时电平监视</span>
          <span style={{ fontSize: 11, color: '#4ADE80', fontFamily: TOKENS.fontMono }}>14 ms · 48kHz</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 120, gap: 4, padding: '8px 0' }}>
          {Array.from({ length: 16 }, (_, i) => {
            const v = 0.22 + 0.78 * Math.abs(Math.sin(t * 7 + i * 0.55) * Math.cos(t * 3.1 - i * 0.3));
            const h = Math.round(v * 104);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: 3,
                  background: i > 11 ? '#E8B04B' : '#4ADE80',
                  opacity: 0.6 + v * 0.4,
                }}
              />
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: TOKENS.fontMono, fontSize: 10.5, color: TOKENS.textSecondary }}>
          <span>AEC3: ON</span>
          <span>OPUS: 64 kbps</span>
          <span>LOSS: 0.0%</span>
        </div>
      </div>
    </div>
  </div>
);

export const renderModuleCard = (
  kind: ModuleCardKind,
  width = 560,
  height = 380,
  t = 0,
): React.ReactNode => {
  switch (kind) {
    case 'text':
      return <BaseTextModuleWindow width={width} height={height} />;
    case 'music':
      return <MusicDeckModuleWindow width={width} height={height} t={t} />;
    case 'game':
      return <GamePresenceModuleWindow width={width} height={height} />;
    case 'devtools':
      return <DevToolsAudioModuleWindow width={width} height={height} t={t} />;
  }
};

/**
 * S2-6 Back of 360° Flipped LXV Window (1280 x 720):
 * Dark frosted Hi-Fi Resource Instrument Dashboard showing Idle / 5-User Voice memory comparison.
 */
export const HiFiResourceBackCard: React.FC<{ revealProgress: number }> = ({ revealProgress }) => {
  const barAnim = Math.max(0, Math.min(1, revealProgress));

  const rows = [
    {
      title: '空闲待机 · 内存占用',
      lxvVal: '38 MB',
      lxvPct: 11 * barAnim,
      otherLabel: '常见 Electron 语音客户端',
      otherVal: '360+ MB',
      otherPct: 92 * barAnim,
    },
    {
      title: '5 人实时语音频道 · 内存占用',
      lxvVal: '54 MB',
      lxvPct: 16 * barAnim,
      otherLabel: '常见 Electron 语音客户端',
      otherVal: '490+ MB',
      otherPct: 98 * barAnim,
    },
  ];

  return (
    <div
      style={{
        width: 1280,
        height: 720,
        borderRadius: 12,
        background: 'linear-gradient(155deg, #161C1B 0%, #111517 55%, #0E1214 100%)',
        border: '1px solid rgba(108, 203, 95, 0.28)',
        boxShadow: '0 32px 84px rgba(0, 0, 0, 0.72), 0 0 80px rgba(108, 203, 95, 0.12)',
        padding: '44px 56px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: TOKENS.fontSans,
        color: TOKENS.textPrimary,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, fontFamily: TOKENS.fontMono, color: '#6CCB5F', letterSpacing: 2 }}>
            HI-FI RESOURCE TELEMETRY · ZERO BLOAT ARCHITECTURE
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, marginTop: 8 }}>
            停用模块，零后台占用
          </div>
        </div>
        <div
          style={{
            padding: '8px 14px',
            borderRadius: 8,
            background: 'rgba(108,203,95,0.12)',
            border: '1px solid rgba(108,203,95,0.28)',
            fontSize: 12.5,
            color: '#A7F3D0',
          }}
        >
          预览参考读数 · 正式版将替换同机实测数据
        </div>
      </div>

      {/* Main Comparison Bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
        {rows.map((r) => (
          <div
            key={r.title}
            style={{
              padding: '24px 28px',
              borderRadius: 14,
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 600, color: TOKENS.textPrimary }}>{r.title}</div>

            {/* LXV Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr 100px', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#6CCB5F' }}>Lxvoice (纯语音核心)</span>
              <div style={{ height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${r.lxvPct}%`,
                    height: '100%',
                    borderRadius: 9,
                    background: 'linear-gradient(90deg, #22C55E 0%, #6CCB5F 100%)',
                  }}
                />
              </div>
              <span style={{ fontSize: 18, fontWeight: 700, fontFamily: TOKENS.fontMono, color: '#6CCB5F', textAlign: 'right' }}>
                {r.lxvVal}
              </span>
            </div>

            {/* Bloated Comparison Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr 100px', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 13.5, color: TOKENS.textSecondary }}>{r.otherLabel}</span>
              <div style={{ height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${r.otherPct}%`,
                    height: '100%',
                    borderRadius: 7,
                    background: 'rgba(255,255,255,0.22)',
                  }}
                />
              </div>
              <span style={{ fontSize: 15, fontFamily: TOKENS.fontMono, color: TOKENS.textTertiary, textAlign: 'right' }}>
                {r.otherVal}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom 3 Metrics Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {[
          { k: '未选模块资源', v: '0 线程 · 0 GPU', d: '重启后彻底不加载代码与网络订阅' },
          { k: '独立进程隔离', v: '原生 Rust 核心', d: '模块故障或界面异常不断开语音' },
          { k: '单安装包交付', v: '按需增减能力', d: '不拆 Lite 版，轻重全由你决定' },
        ].map((m) => (
          <div
            key={m.k}
            style={{
              padding: '16px 20px',
              borderRadius: 12,
              background: 'rgba(108,203,95,0.06)',
              border: '1px solid rgba(108,203,95,0.16)',
            }}
          >
            <div style={{ fontSize: 11.5, color: '#86EFAC', fontFamily: TOKENS.fontMono }}>{m.k}</div>
            <div style={{ fontSize: 19, fontWeight: 700, marginTop: 4 }}>{m.v}</div>
            <div style={{ fontSize: 12, color: TOKENS.textSecondary, marginTop: 4 }}>{m.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
