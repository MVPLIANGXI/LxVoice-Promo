/**
 * Master 90.20s Promo Timeline — strictly locked to Velvet Orbit.wav
 * Measured beat grid: 120.000 BPM, t0 = 0.450s, 1 bar = 2.000s, 1 beat = 0.500s, 1/2 beat = 0.250s.
 * Every act, cut, transition, and SFX trigger derives from exact seconds so fps can be tuned cleanly.
 */

export const MASTER_VIDEO = {
  width: 1920,
  height: 1080,
  /** 30fps delivers crisp 1080p full-90.2s rendering reliably on CPU (~4-5 min) while keeping 60fps-ready second math */
  fps: 30,
  durationSec: 90.2,
  durationInFrames: Math.round(90.2 * 30), // 2706 frames
} as const;

export const BEAT_GRID = {
  bpm: 120.0,
  t0: 0.45,
  barSec: 2.0,
  beatSec: 0.5,
  halfBeatSec: 0.25,
  barTime: (bar: number) => 0.45 + (bar - 1) * 2.0,
} as const;

export const secToFrame = (sec: number, fps: number = MASTER_VIDEO.fps): number =>
  Math.round(sec * fps);

/**
 * Exact second timestamps from lxv-promo-video-storyboard-2026-12-31.md
 */
export const PROMO_TIMELINE = {
  act1: {
    start: 0.0,
    end: 16.45,
    basePop: 0.45, // ⚡ Bar 1 Rhodes chord
    piecePops: [0.95, 1.7, 2.45, 3.2, 3.95, 4.95, 5.7, 6.45] as const,
    cursorEnterStart: 6.95,
    cursorCenterAt: 7.45,
    shakeStart: 7.45,
    boomAt: 8.45, // ⚡ Bar 5 Drop
    tilt3dStart: 8.45,
    tilt3dEnd: 10.45,
    quickCuts: [
      { id: 'c1', pieceId: 'channelList', label: 'CHANNEL TREE', color: '#22D3EE', start: 10.45, end: 11.45, snapAt: 10.95 },
      { id: 'c2', pieceId: 'moduleRail', label: 'HEX MODULE RAIL', color: '#A855F7', start: 11.45, end: 12.45, snapAt: 11.95 },
      { id: 'c3', pieceId: 'voiceControlBar', label: 'VOICE CONTROL BAR', color: '#F43F5E', start: 12.45, end: 13.45, snapAt: 12.95 },
      { id: 'c4', pieceId: 'voiceRingInner', label: 'VOICE RING CORE', color: '#F59E0B', start: 13.45, end: 14.45, snapAt: 13.95 },
    ] as const,
    rewindStart: 14.45,
    rewindCollapseAt: 16.2,
    assembledAt: 16.45, // ⚡ Bar 9
  },

  transA: {
    start: 16.45,
    end: 18.45,
    lightSweepInStart: 16.7,
    lightSweepInEnd: 17.25,
    lightSweepBackStart: 17.45,
    lightSweepBackEnd: 17.95,
    cursorMoveStart: 17.85,
    hexClickAt: 18.35,
  },

  act2: {
    start: 18.45,
    end: 40.45,
    paperPullStart: 18.45,
    paperPullEnd: 20.45,
    cylinderStart: 20.45,
    cylinderEnd: 24.45,
    focusDropStart: 24.45,
    rapidCutStart: 25.45, // 0.250s exact half-beat flash cuts (12 cuts)
    rapidCutEnd: 28.45,
    mazeStart: 28.45,
    mazeAlertAt: 32.05, // 99% alert crimson flip
    evaporateAt: 32.45, // ⚡ Bar 17 silence + Telegram particle dissolve
    flipStart: 33.45,
    flipSettled: 34.85,
    dashboardHoldEnd: 40.45,
  },

  transB: {
    start: 40.45,
    end: 42.45,
    flipBackEnd: 41.35,
    clickChannelAt: 41.65,
    clickJoinAt: 42.35,
  },

  act3: {
    start: 42.45,
    end: 66.45,
    focalSpinStart: 42.45,
    focalGreenAt: 44.45, // ⚡ Bar 23 12-o'clock green completion sweep
    fiveInhaleStart: 44.55,
    tenReflowAt: 48.45, // ⚡ Bar 25 strings + drums burst -> 15-member dual ring + macro camera
    macroEnd: 54.45,
    cardOpenAt: 54.95,
    pokeClickAt: 55.65,
    volumeMenuAt: 56.65,
    volumeCloseAt: 58.2,
    crowdDotsStart: 58.45, // 50-person dot matrix ring
    deepMuteAt: 64.45, // ⚡ Bar 33 underwater low-pass drop!
    leaveVoiceAt: 66.0,
  },

  act4: {
    start: 66.45,
    end: 80.45,
    rippleTimes: [66.45, 67.45, 68.45, 69.45, 70.45] as const,
    sixthRippleAt: 70.45,
    serverHitAt: 71.25,
    fingerprintFlashAt: 71.65,
    serverCenterAt: 72.45, // Bar 37 wide cosmic strings
    friendsArriveStart: 72.45,
    friendsArriveEnd: 75.45,
    globeRevealStart: 75.45,
    globeHeroEnd: 80.45,
  },

  outro: {
    start: 80.45,
    end: 90.2,
    globeRingStart: 80.45, // ⚡ Bar 41 light Rhodes returns
    morphAvatarAt: 82.45, // ⚡ Ring finishes -> Earth becomes user avatar
    pullbackWindowEnd: 86.45,
    jellyStart: 86.45,
    logoLockAt: 88.45, // ⚡ Final crisp beat -> Blue/White LXV Logo lockup
    fadeOutStart: 89.45,
  },
} as const;
