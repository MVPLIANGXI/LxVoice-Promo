/**
 * 1:1 Authentic LXV (Lxvoice) Windows 11 WinUI 3 Dark Mica tokens.
 * Directly matched to client/windows/Styles/ThemeTokens.xaml and real screenshots
 * (p7-voice-1280.png, p6-voice-11-speaking-1280.png, tree-speaking-1280x720.png).
 */

export const TOKENS = {
  /** Deep pure studio canvas background */
  canvasBg: '#09090B',

  /** Authentic neutral dark WinUI 3 Mica surfaces (no heavy cyan sci-fi tint) */
  micaWindowBg: '#1C1E21',
  micaPaneBg: '#232629',
  micaTitleBarBg: '#1E2023',
  surfaceRaised: 'rgba(255, 255, 255, 0.055)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.065)',
  surfaceControlBar: 'rgba(42, 45, 49, 0.92)',
  surfaceButton: 'rgba(255, 255, 255, 0.065)',
  borderSubtle: 'rgba(0, 0, 0, 0.28)',
  borderLight: 'rgba(255, 255, 255, 0.085)',
  borderHighlightTop: 'rgba(255, 255, 255, 0.14)',

  /** Text hierarchy (ThemeTokens.xaml Dark) */
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.77)',
  textTertiary: 'rgba(255, 255, 255, 0.53)',

  /** Authentic Lxvoice semantic colors */
  lxvLogoBlue: '#005FB8',
  accentBlue: '#60CDFF',
  selfDiscBg: '#4BB4F5',
  speakingAmber: '#E8B04B',
  speakingAmberGlow: 'rgba(232, 176, 75, 0.35)',
  confirmedGreen: '#6CCB5F',
  dangerRose: '#FF99A4',
  ringGuide: 'rgba(255, 255, 255, 0.10)',

  /** Exact 6 low-saturation seeded avatar colors from ThemeTokens.xaml */
  avatars: [
    '#4F6D80', // LxAvatar1Brush
    '#6B5F86', // LxAvatar2Brush
    '#7E5F52', // LxAvatar3Brush
    '#4E7A63', // LxAvatar4Brush
    '#6E6A4E', // LxAvatar5Brush
    '#7A5468', // LxAvatar6Brush
  ] as const,

  /** High-saturation neon cursor spectrum for Shot 1 floral burst & assembly */
  cursorPalette: [
    '#A855F7', // Vivid Violet
    '#22D3EE', // Electric Cyan
    '#F43F5E', // Neon Rose Pink
    '#4ADE80', // Neon Mint Green
    '#F59E0B', // Warm Amber Orange
    '#38BDF8', // Sky Electric Blue
    '#E879F9', // Orchid Magenta
    '#A3E635', // Acid Lime
  ] as const,

  /** Typography stack matching Windows Fluent UI + CJK sans fallback */
  fontSans:
    '"Segoe UI Variable", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif',
  fontMono: '"Cascadia Mono", "JetBrains Mono", "Consolas", monospace',
} as const;
